import { Contact } from './contact.model.js';
import type { ContactInput } from './contact.schema.js';

/** Où sont enregistrés les messages (MongoDB en vrai, une liste en mémoire dans les tests) */
export interface ContactStore {
  save(message: ContactInput): Promise<void>;
}

/** Comment Malek est prévenu d'un nouveau message (e-mail à l'étape suivante) */
export interface ContactNotifier {
  notify(message: ContactInput): Promise<void>;
}

export const mongoContactStore: ContactStore = {
  async save({ company, ...message }) {
    // Entreprise non renseignée : le champ est absent du document, pas « undefined »
    await Contact.create(company ? { ...message, company } : message);
  },
};

export const noNotification: ContactNotifier = { notify: async () => {} };

export interface ContactService {
  /** Enregistre le message puis prévient Malek. Échoue seulement si l'enregistrement échoue. */
  submit(message: ContactInput): Promise<void>;
}

export function createContactService(
  store: ContactStore = mongoContactStore,
  notifier: ContactNotifier = noNotification,
): ContactService {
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
