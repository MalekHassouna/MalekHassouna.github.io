import type { Config } from './config.js';
import { createContactService, createMongoContactStore } from './contact/contact.service.js';
import type { AppServices } from './create-app.js';
import { pingDatabase } from './db.js';
import { createNotifier } from './mail/mailer.js';

/**
 * Les vraies dépendances de l'API : notification par e-mail, et base MongoDB si MONGODB_URI
 * est définie (en production, il n'y en a pas : les messages sont transmis par e-mail).
 */
export function createServices(config: Config): AppServices {
  const notifier = createNotifier(config);
  const uri = config.MONGODB_URI;
  if (!uri) return { contact: createContactService(null, notifier) };
  return {
    contact: createContactService(createMongoContactStore(uri), notifier),
    database: { ping: () => pingDatabase(uri) },
  };
}
