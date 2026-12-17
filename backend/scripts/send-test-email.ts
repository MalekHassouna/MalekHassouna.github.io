/**
 * Envoie une notification d'exemple pour vérifier la configuration e-mail du fichier .env.
 * Usage : npm run mail:test
 */
import { loadConfig } from '../src/config.js';
import { createEmailNotifier, createSmtpTransport, mailSettings } from '../src/mail/mailer.js';

const settings = mailSettings(loadConfig());
if (!settings) {
  console.error('Renseignez SMTP_USER et SMTP_PASS dans backend/.env (voir .env.example).');
  process.exit(1);
}

const transport = createSmtpTransport(settings);
try {
  await transport.verify();
  await createEmailNotifier(transport, settings).notify({
    name: 'Test du portfolio',
    email: settings.to,
    company: 'Vérification de la configuration',
    message: 'Ceci est un message de test.\nSi vous le lisez, les notifications fonctionnent.',
    lang: 'fr',
  });
  console.log(`E-mail de test envoyé à ${settings.to}`);
} catch (error) {
  console.error(`Échec de l'envoi : ${error instanceof Error ? error.message : error}`);
  process.exit(1);
} finally {
  transport.close();
}
