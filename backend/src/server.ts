import { createApp } from './app.js';
import { loadConfig } from './config.js';

const config = loadConfig();
const app = createApp(config);

const server = app.listen(config.PORT, () => {
  console.log(`API du portfolio prête sur http://localhost:${config.PORT} (${config.NODE_ENV})`);
});

// Arrêt propre (Ctrl+C, arrêt du conteneur Docker) : on termine les requêtes en cours
for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.on(signal, () => {
    console.log(`${signal} reçu, arrêt de l'API…`);
    server.close(() => process.exit(0));
  });
}
