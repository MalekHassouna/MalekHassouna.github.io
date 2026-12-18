/**
 * Démarrage en serveur classique : développement local (`npm run dev`) et Docker.
 * Sur Vercel, c'est index.ts qui sert de point d'entrée.
 */
import { loadConfig } from './config.js';
import { createApp } from './create-app.js';
import { connectDatabase, disconnectDatabase } from './db.js';
import { createSmtpTransport, mailSettings } from './mail/mailer.js';
import { createServices } from './services.js';

const config = loadConfig();

// En serveur classique, on vérifie la base dès le démarrage : erreur claire tout de suite
if (config.MONGODB_URI) {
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
} else {
  console.log('Sans base de données : les messages sont transmis uniquement par e-mail');
}

// Vérifie les identifiants SMTP au démarrage, sans bloquer l'API si Gmail ne répond pas
const mail = mailSettings(config);
if (mail) {
  const probe = createSmtpTransport(mail);
  probe
    .verify()
    .then(() => console.log(`Notifications e-mail actives vers ${mail.to}`))
    .catch((error: Error) =>
      console.error(
        `Connexion SMTP impossible, vérifiez SMTP_USER et SMTP_PASS : ${error.message}`,
      ),
    )
    .finally(() => probe.close());
} else {
  console.warn('Notifications e-mail non configurées (SMTP_USER / SMTP_PASS) : affichage console');
}

const app = createApp(config, createServices(config));
const server = app.listen(config.PORT, () => {
  console.log(`API du portfolio prête sur http://localhost:${config.PORT} (${config.NODE_ENV})`);
});

// Arrêt propre (Ctrl+C, arrêt du conteneur Docker) : requêtes en cours terminées, base fermée
for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.on(signal, () => {
    console.log(`${signal} reçu, arrêt de l'API…`);
    server.close(async () => {
      if (config.MONGODB_URI) await disconnectDatabase();
      process.exit(0);
    });
  });
}
