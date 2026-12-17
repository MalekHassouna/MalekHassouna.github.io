import cors from 'cors';
import express, { type ErrorRequestHandler, type Express } from 'express';
import helmet from 'helmet';
import type { Config } from './config.js';
import { contactRouter } from './contact/contact.routes.js';
import { type ContactService, createContactService } from './contact/contact.service.js';
import { databaseIsUp } from './db.js';

export interface AppServices {
  contact: ContactService;
}

/**
 * Application Express, sans démarrage du serveur :
 * les tests l'utilisent directement, server.ts la met en écoute.
 */
export function createApp(
  config: Config,
  services: AppServices = { contact: createContactService() },
): Express {
  const app = express();

  app.disable('x-powered-by');
  // Derrière un hébergeur (proxy), l'adresse du visiteur vient de l'en-tête X-Forwarded-For :
  // indispensable pour que la limite d'envois s'applique à chaque visiteur, et non à tous.
  app.set('trust proxy', config.TRUST_PROXY);
  // En-têtes de sécurité HTTP (pas de sniffing, pas d'iframe, etc.)
  app.use(helmet());
  // Seul le site Angular peut appeler l'API depuis un navigateur
  app.use(cors({ origin: config.CORS_ORIGINS, methods: ['GET', 'POST'] }));
  // Corps JSON limité : un message de contact tient largement dans 10 ko
  app.use(express.json({ limit: '10kb' }));

  // Route de vérification : l'API répond-elle, et la base est-elle joignable ?
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', database: databaseIsUp() ? 'up' : 'down' });
  });

  app.use(
    '/api/contact',
    contactRouter(services.contact, { maxPerHour: config.CONTACT_MAX_PER_HOUR }),
  );

  // Toute autre adresse : 404 en JSON
  app.use((_req, res) => {
    res.status(404).json({ error: 'not_found' });
  });

  // Erreurs : JSON mal formé ou trop gros → 400 / 413, le reste → 500 sans détail interne
  const onError: ErrorRequestHandler = (err, _req, res, _next) => {
    const status = typeof err?.status === 'number' ? err.status : 500;
    if (status >= 500) console.error(err);
    const error =
      status === 413 ? 'payload_too_large' : status >= 500 ? 'internal_error' : 'bad_request';
    res.status(status).json({ error });
  };
  app.use(onError);

  return app;
}
