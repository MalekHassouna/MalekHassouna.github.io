import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { loadConfig } from '../src/config.js';
import { createContactService } from '../src/contact/contact.service.js';
import { createApp } from '../src/create-app.js';

// Doublures : pas de vraie base dans ces tests
let databaseUp = true;
const services = {
  contact: createContactService({ save: async () => {} }),
  database: { ping: async () => databaseUp },
};
const app = createApp(
  loadConfig({ NODE_ENV: 'test', CORS_ORIGINS: 'http://localhost:4200' }),
  services,
);

describe('API', () => {
  it('répond sur /api/health quand la base répond', async () => {
    databaseUp = true;
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok', database: 'up' });
    expect(res.headers['cache-control']).toBe('no-store');
  });

  it('signale une panne de base par un 503 (pour la surveillance)', async () => {
    databaseUp = false;
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(503);
    expect(res.body).toEqual({ status: 'degraded', database: 'down' });
    databaseUp = true;
  });

  it('fonctionne sans base de données (e-mail uniquement)', async () => {
    const noDb = createApp(loadConfig({ NODE_ENV: 'test' }), {
      contact: createContactService(null),
    });
    const res = await request(noDb).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok', database: 'disabled' });
  });

  it('répond aux requêtes préalables CORS du site, en les gardant 10 min', async () => {
    const res = await request(app)
      .options('/api/contact')
      .set('Origin', 'http://localhost:4200')
      .set('Access-Control-Request-Method', 'POST')
      .set('Access-Control-Request-Headers', 'content-type');
    expect(res.status).toBe(204);
    expect(res.headers['access-control-allow-origin']).toBe('http://localhost:4200');
    expect(res.headers['access-control-allow-methods']).toBe('GET,POST');
    expect(res.headers['access-control-max-age']).toBe('600');
  });

  it('renvoie une 404 en JSON pour une adresse inconnue', async () => {
    const res = await request(app).get('/api/inconnue');
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: 'not_found' });
  });

  it('autorise le site Angular et lui seul (CORS)', async () => {
    const ok = await request(app).get('/api/health').set('Origin', 'http://localhost:4200');
    expect(ok.headers['access-control-allow-origin']).toBe('http://localhost:4200');

    const other = await request(app).get('/api/health').set('Origin', 'https://pirate.example');
    expect(other.headers['access-control-allow-origin']).toBeUndefined();
  });

  it('refuse un JSON mal formé ou trop gros', async () => {
    const bad = await request(app)
      .post('/api/health')
      .set('Content-Type', 'application/json')
      .send('{ "nom": ');
    expect(bad.status).toBe(400);
    expect(bad.body).toEqual({ error: 'bad_request' });

    const big = await request(app)
      .post('/api/health')
      .set('Content-Type', 'application/json')
      .send(JSON.stringify({ message: 'x'.repeat(20_000) }));
    expect(big.status).toBe(413);
  });

  it('envoie les en-têtes de sécurité et masque Express', async () => {
    const res = await request(app).get('/api/health');
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['x-powered-by']).toBeUndefined();
  });
});

describe('Configuration', () => {
  it('refuse une configuration invalide avec un message clair', () => {
    expect(() => loadConfig({ PORT: 'abc' })).toThrow(/Configuration invalide/);
    expect(() => loadConfig({ CORS_ORIGINS: 'pas-une-url' })).toThrow(/Configuration invalide/);
  });

  it('lit plusieurs adresses autorisées', () => {
    const config = loadConfig({ CORS_ORIGINS: 'http://a.fr, http://b.fr' });
    expect(config.CORS_ORIGINS).toEqual(['http://a.fr', 'http://b.fr']);
    expect(config.PORT).toBe(3000);
    // En développement, la base Docker locale est utilisée par défaut…
    expect(config.MONGODB_URI).toBe('mongodb://127.0.0.1:27017/portfolio');
  });

  it('n’utilise aucune base en production sauf si elle est configurée', () => {
    const prod = loadConfig({
      NODE_ENV: 'production',
      CORS_ORIGINS: 'https://malekhassouna.github.io',
      SMTP_USER: 'a@gmail.com',
      SMTP_PASS: 'x',
    });
    expect(prod.MONGODB_URI).toBeUndefined();
    expect(loadConfig({ NODE_ENV: 'test' }).MONGODB_URI).toBeUndefined();
  });

  it('se considère en production sur Vercel, même sans NODE_ENV', () => {
    const vercel = loadConfig({
      VERCEL: '1',
      CORS_ORIGINS: 'https://malekhassouna.github.io',
      SMTP_USER: 'a@gmail.com',
      SMTP_PASS: 'x',
    });
    expect(vercel.NODE_ENV).toBe('production');
    expect(vercel.MONGODB_URI).toBeUndefined(); // jamais la base locale en ligne
    // …donc une configuration incomplète est refusée au lieu de tourner « en développement »
    expect(() => loadConfig({ VERCEL: '1' })).toThrow(/SMTP_USER et SMTP_PASS sont obligatoires/);
    expect(loadConfig({ VERCEL: '1', NODE_ENV: 'test' }).NODE_ENV).toBe('test');
  });

  it('refuse une adresse MongoDB invalide', () => {
    expect(() => loadConfig({ MONGODB_URI: 'http://localhost' })).toThrow(/mongodb:\/\//);
  });
});
