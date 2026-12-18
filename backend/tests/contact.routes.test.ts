import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { loadConfig } from '../src/config.js';
import type { ContactInput } from '../src/contact/contact.schema.js';
import {
  type ContactNotifier,
  type ContactStore,
  createContactService,
} from '../src/contact/contact.service.js';
import { createApp } from '../src/create-app.js';

const valid = {
  name: 'Julie Martin',
  email: 'Julie.Martin@Entreprise.fr',
  company: 'Airbus',
  message: 'Bonjour Malek, votre profil nous intéresse pour un poste en IA générative.',
  lang: 'fr',
};

// Base et notifications remplacées par des listes en mémoire
let saved: ContactInput[];
let notified: ContactInput[];
let storeFails: boolean;
let notifierFails: boolean;

const store: ContactStore = {
  async save(message) {
    if (storeFails) throw new Error('base injoignable');
    saved.push(message);
  },
};
const notifier: ContactNotifier = {
  async notify(message) {
    if (notifierFails) throw new Error('SMTP indisponible');
    notified.push(message);
  },
};

function makeApp(env: Record<string, string> = {}) {
  const config = loadConfig({ NODE_ENV: 'test', ...env });
  return createApp(config, {
    contact: createContactService(store, notifier),
    database: { ping: async () => true },
  });
}

const post = (app: ReturnType<typeof makeApp>, body: unknown) =>
  request(app)
    .post('/api/contact')
    .send(body as object);

beforeEach(() => {
  saved = [];
  notified = [];
  storeFails = false;
  notifierFails = false;
});

describe('POST /api/contact', () => {
  it('enregistre un message valide, nettoyé, puis prévient Malek', async () => {
    const res = await post(makeApp(), { ...valid, name: '  Julie Martin  ' });
    expect(res.status).toBe(201);
    expect(res.body).toEqual({ status: 'sent' });
    expect(saved).toEqual([{ ...valid, email: 'julie.martin@entreprise.fr' }]);
    expect(notified).toHaveLength(1);
  });

  it('accepte un message sans entreprise, en anglais par défaut français', async () => {
    const { company: _c, lang: _l, ...rest } = valid;
    expect((await post(makeApp(), { ...rest, company: '   ' })).status).toBe(201);
    expect(saved[0]?.company).toBeUndefined();
    expect(saved[0]?.lang).toBe('fr');
  });

  it('ignore les champs inconnus (pas d’injection de statut ou de date)', async () => {
    await post(makeApp(), { ...valid, status: 'read', createdAt: '2000-01-01', $where: '1' });
    expect(Object.keys(saved[0] ?? {}).sort()).toEqual([
      'company',
      'email',
      'lang',
      'message',
      'name',
    ]);
  });

  it('signale chaque champ manquant ou invalide', async () => {
    const res = await post(makeApp(), {
      name: '',
      email: 'pas-un-email',
      message: 'Court',
      lang: 'de',
    });
    expect(res.status).toBe(400);
    expect(res.body).toEqual({
      error: 'validation_error',
      fields: { name: 'required', email: 'invalid', message: 'too_short', lang: 'invalid' },
    });
    expect(saved).toHaveLength(0);
  });

  it('signale les champs absents et les textes trop longs', async () => {
    const missing = await post(makeApp(), {});
    expect(missing.body.fields).toEqual({
      name: 'required',
      email: 'required',
      message: 'required',
    });

    const long = await post(makeApp(), { ...valid, message: 'x'.repeat(5001) });
    expect(long.body.fields).toEqual({ message: 'too_long' });
  });

  it('fait semblant d’accepter un robot qui remplit le champ piège, sans rien enregistrer', async () => {
    const res = await post(makeApp(), { ...valid, website: 'https://spam.example' });
    expect(res.status).toBe(201);
    expect(saved).toHaveLength(0);
    expect(notified).toHaveLength(0);
  });

  it('limite les envois par visiteur et par heure', async () => {
    const app = makeApp({ CONTACT_MAX_PER_HOUR: '2' });
    expect((await post(app, valid)).status).toBe(201);
    expect((await post(app, valid)).status).toBe(201);
    const blocked = await post(app, valid);
    expect(blocked.status).toBe(429);
    expect(blocked.body).toEqual({ error: 'too_many_requests' });
    expect(saved).toHaveLength(2);
  });

  it('répond 503 si la base est injoignable, pour que le site propose l’e-mail direct', async () => {
    storeFails = true;
    const res = await post(makeApp(), valid);
    expect(res.status).toBe(503);
    expect(res.body).toEqual({ error: 'unavailable' });
  });

  describe('sans base de données (production)', () => {
    const appWithoutDb = () =>
      createApp(loadConfig({ NODE_ENV: 'test' }), {
        contact: createContactService(null, notifier),
      });

    it('transmet le message par e-mail', async () => {
      const res = await post(appWithoutDb(), valid);
      expect(res.status).toBe(201);
      expect(notified).toHaveLength(1);
      expect(saved).toHaveLength(0);
    });

    it('signale l’échec de l’e-mail au visiteur (503), qui peut écrire directement', async () => {
      notifierFails = true;
      const res = await post(appWithoutDb(), valid);
      expect(res.status).toBe(503);
      expect(res.body).toEqual({ error: 'unavailable' });
    });
  });

  it('confirme l’envoi même si la notification échoue (le message est en base)', async () => {
    notifierFails = true;
    const res = await post(makeApp(), valid);
    expect(res.status).toBe(201);
    expect(saved).toHaveLength(1);
  });

  it('refuse un corps qui n’est pas un objet JSON', async () => {
    const res = await request(makeApp())
      .post('/api/contact')
      .set('Content-Type', 'text/plain')
      .send('bonjour');
    expect(res.status).toBe(400);
  });
});
