/**
 * Point d'entrée Vercel (fonction serverless).
 * Vercel détecte ce fichier (src/index.ts, qui importe Express) et appelle l'application
 * exportée à chaque requête : pas de app.listen() ici. En local, voir server.ts.
 *
 * Une configuration invalide (ex. SMTP absent en production) fait échouer le chargement :
 * l'API refuse de fonctionner plutôt que de perdre des messages en silence.
 */
import express from 'express';
import { loadConfig } from './config.js';
import { createApp } from './create-app.js';
import { createServices } from './services.js';

const config = loadConfig();

const app = express();
app.disable('x-powered-by');
app.use(createApp(config, createServices(config)));

export default app;
