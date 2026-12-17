import { describe, expect, it } from 'vitest';
import { Contact, CONTACT_LIMITS } from '../src/contact/contact.model.js';

// validate() vérifie les règles du modèle sans base de données
const valid = {
  name: '  Julie Martin ',
  email: ' Julie.Martin@Entreprise.FR ',
  company: 'Airbus',
  message: 'Bonjour Malek, votre profil nous intéresse.',
  lang: 'fr',
};

async function errorsOf(data: Record<string, unknown>): Promise<string[]> {
  try {
    await new Contact(data).validate();
    return [];
  } catch (error) {
    return Object.keys((error as { errors: object }).errors);
  }
}

describe('Modèle de message', () => {
  it('accepte un message complet et le nettoie', async () => {
    const doc = new Contact(valid);
    await doc.validate();
    expect(doc.name).toBe('Julie Martin');
    expect(doc.email).toBe('julie.martin@entreprise.fr');
    expect(doc.status).toBe('new');
    expect(doc.createdAt).toBeInstanceOf(Date);
  });

  it('rend l’entreprise facultative et le français par défaut', async () => {
    const { company: _c, lang: _l, ...rest } = valid;
    const doc = new Contact(rest);
    await doc.validate();
    expect(doc.company).toBeUndefined();
    expect(doc.lang).toBe('fr');
  });

  it('exige le nom, l’e-mail et le message', async () => {
    expect(await errorsOf({})).toEqual(expect.arrayContaining(['name', 'email', 'message']));
  });

  it('refuse un e-mail invalide', async () => {
    expect(await errorsOf({ ...valid, email: 'julie@' })).toEqual(['email']);
    expect(await errorsOf({ ...valid, email: 'julie martin@a.fr' })).toEqual(['email']);
  });

  it('respecte les longueurs minimales et maximales', async () => {
    // 10 caractères : le minimum exact est accepté
    expect(await errorsOf({ ...valid, message: 'x'.repeat(CONTACT_LIMITS.messageMin) })).toEqual(
      [],
    );
    expect(await errorsOf({ ...valid, message: 'Court' })).toEqual(['message']);
    expect(await errorsOf({ ...valid, message: 'x'.repeat(CONTACT_LIMITS.message + 1) })).toEqual([
      'message',
    ]);
    expect(await errorsOf({ ...valid, name: 'x'.repeat(CONTACT_LIMITS.name + 1) })).toEqual([
      'name',
    ]);
  });

  it('n’accepte que le français ou l’anglais', async () => {
    expect(await errorsOf({ ...valid, lang: 'de' })).toEqual(['lang']);
  });

  it('supprime automatiquement les messages après un an (RGPD)', () => {
    const ttl = Contact.schema
      .indexes()
      .find(([fields]) => 'createdAt' in fields && !('status' in fields));
    expect(ttl?.[1]).toMatchObject({ expireAfterSeconds: 365 * 24 * 60 * 60 });
  });
});
