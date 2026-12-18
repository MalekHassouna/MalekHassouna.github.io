import cors from 'cors';
import express, { type ErrorRequestHandler, type Express, type RequestHandler } from 'express';
import { rateLimit } from 'express-rate-limit';
import helmetImport from 'helmet';
import type { Config } from './config.js';
import { contactRouter } from './contact/contact.routes.js';
import type { ContactService } from './contact/contact.service.js';

/**
 * helmet est publié en double format (ESM et CommonJS). Selon le compilateur, l'import par défaut
 * est la fonction elle-même (TypeScript local, Node.js) ou un module qui la range sous `default`
 * (vérification de types de Vercel). On accepte les deux formes : même résultat à l'exécution.
 */
const helmet = (
  typeof helmetImport === 'function' ? helmetImport : (helmetImport as { default: unknown }).default
) as () => RequestHandler;

/** Dépendances de l'application : les vraies (services.ts) ou des doublures dans les tests */
export interface AppServices {
  contact: ContactService;
  /** Absente quand l'API fonctionne sans base (e-mail uniquement) */
  database?: { ping(): Promise<boolean> };
}

/**
 * Application Express, sans démarrage du serveur :
 * - server.ts la met en écoute (local, Docker) ;
 * - index.ts l'exporte pour Vercel ;
 * - les tests l'utilisent directement.
 */
export function createApp(config: Config, services: AppServices): Express {
  const app = express();

  app.disable('x-powered-by');
  // Derrière un hébergeur (proxy), l'adresse du visiteur vient de l'en-tête X-Forwarded-For :
  // indispensable pour que la limite d'envois s'applique à chaque visiteur, et non à tous.
  app.set('trust proxy', config.TRUST_PROXY);
  // En-têtes de sécurité HTTP (pas de sniffing, pas d'iframe, etc.)
  app.use(helmet());
  // Seul le site Angular peut appeler l'API depuis un navigateur
  app.use(
    cors({
      origin: config.CORS_ORIGINS,
      methods: ['GET', 'POST'],
      allowedHeaders: ['Content-Type'],
      maxAge: 600, // le navigateur garde l'autorisation 10 min : moins de requêtes préalables
    }),
  );
  // Corps JSON limité : un message de contact tient largement dans 10 ko
  app.use(express.json({ limit: '10kb' }));

  // Route de vérification pour la surveillance (UptimeRobot) : l'API répond-elle, la base aussi ?
  // Elle interroge vraiment la base, ce qui empêche aussi Atlas de la mettre en pause.
  app.get(
    '/api/health',
    rateLimit({ windowMs: 60_000, limit: 30, standardHeaders: 'draft-8', legacyHeaders: false }),
    async (_req, res) => {
      res.set('Cache-Control', 'no-store');
      if (!services.database) {
        res.json({ status: 'ok', database: 'disabled' });
        return;
      }
      const up = await services.database.ping();
      res
        .status(up ? 200 : 503)
        .json({ status: up ? 'ok' : 'degraded', database: up ? 'up' : 'down' });
    },
  );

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
