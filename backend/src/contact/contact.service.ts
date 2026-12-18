import { connectDatabase } from '../db.js';
import { Contact } from './contact.model.js';
import type { ContactInput } from './contact.schema.js';

/** Où sont enregistrés les messages (MongoDB en vrai, une liste en mémoire dans les tests) */
export interface ContactStore {
  save(message: ContactInput): Promise<void>;
}

/** Comment Malek est prévenu d'un nouveau message (e-mail, voir mail/mailer.ts) */
export interface ContactNotifier {
  notify(message: ContactInput): Promise<void>;
}

/** Stockage dans MongoDB, connexion établie à la première utilisation puis réutilisée */
export function createMongoContactStore(uri: string): ContactStore {
  return {
    async save({ company, ...message }) {
      await connectDatabase(uri);
      // Entreprise non renseignée : le champ est absent du document, pas « undefined »
      await Contact.create(company ? { ...message, company } : message);
    },
  };
}

export const noNotification: ContactNotifier = { notify: async () => {} };

export interface ContactService {
  /** Enregistre le message puis prévient Malek. Échoue seulement si l'enregistrement échoue. */
  submit(message: ContactInput): Promise<void>;
}

/**
 * - Avec une base : le message est enregistré (indispensable), puis Malek est prévenu (au mieux).
 * - Sans base : l'e-mail est le seul canal, donc indispensable ; s'il échoue, l'erreur remonte
 *   et le visiteur se voit proposer l'adresse e-mail directe. Aucun message perdu en silence.
 */
export function createContactService(
  store: ContactStore | null,
  notifier: ContactNotifier = noNotification,
): ContactService {
  if (!store) return { submit: (message) => notifier.notify(message) };
  return {
    async submit(message) {
      await store.save(message);
      // Le message est en sécurité dans la base : un échec de notification ne doit pas
      // faire croire au visiteur que son envoi a échoué.
      try {
        await notifier.notify(message);
      } catch (error) {
        console.error('Notification du nouveau message impossible :', error);
      }
    },
  };
}
