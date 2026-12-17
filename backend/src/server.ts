import { createApp } from './app.js';
import { loadConfig } from './config.js';
import { createContactService, mongoContactStore } from './contact/contact.service.js';
import { connectDatabase, disconnectDatabase } from './db.js';
import {
  consoleNotifier,
  createEmailNotifier,
  createSmtpTransport,
  mailSettings,
} from './mail/mailer.js';

const config = loadConfig();

try {
  await connectDatabase(config.MONGODB_URI);
  console.log('Connecté à MongoDB');
} catch (error) {
  console.error(
    'Impossible de joindre MongoDB. En local, lancez-la avec `docker compose up -d` à la racine du projet.',
  );
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}

// Notification par e-mail si elle est configurée (obligatoire en production, voir config.ts)
const mail = mailSettings(config);
let notifier = consoleNotifier;
if (mail) {
  const transport = createSmtpTransport(mail);
  notifier = createEmailNotifier(transport, mail);
  // Vérifie les identifiants au démarrage, sans bloquer l'API si Gmail ne répond pas
  transport
    .verify()
    .then(() => console.log(`Notifications e-mail actives vers ${mail.to}`))
    .catch((error: Error) =>
      console.error(
        `Connexion SMTP impossible, vérifiez SMTP_USER et SMTP_PASS : ${error.message}`,
      ),
    );
} else {
  console.warn('Notifications e-mail non configurées (SMTP_USER / SMTP_PASS) : affichage console');
}

const app = createApp(config, { contact: createContactService(mongoContactStore, notifier) });
const server = app.listen(config.PORT, () => {
  console.log(`API du portfolio prête sur http://localhost:${config.PORT} (${config.NODE_ENV})`);
});

// Arrêt propre (Ctrl+C, arrêt du conteneur Docker) : requêtes en cours terminées, base fermée
for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.on(signal, () => {
    console.log(`${signal} reçu, arrêt de l'API…`);
    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
  });
}
