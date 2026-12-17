import { createApp } from './app.js';
import { loadConfig } from './config.js';
import { connectDatabase, disconnectDatabase } from './db.js';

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

const app = createApp(config);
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
