import type { Config } from './config.js';
import { createContactService, createMongoContactStore } from './contact/contact.service.js';
import type { AppServices } from './create-app.js';
import { pingDatabase } from './db.js';
import { createNotifier } from './mail/mailer.js';

/** Les vraies dépendances de l'API : MongoDB et notification par e-mail */
export function createServices(config: Config): AppServices {
  return {
    contact: createContactService(
      createMongoContactStore(config.MONGODB_URI),
      createNotifier(config),
    ),
    database: { ping: () => pingDatabase(config.MONGODB_URI) },
  };
}
