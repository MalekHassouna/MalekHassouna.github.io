import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { ContactInputSchema, fieldErrors, HONEYPOT_FIELD } from './contact.schema.js';
import type { ContactService } from './contact.service.js';

export interface ContactRouteOptions {
  /** Nombre maximal d'envois par visiteur et par heure */
  maxPerHour: number;
}

/**
 * POST /api/contact
 * - 201 { status: 'sent' }                       message enregistré
 * - 400 { error: 'validation_error', fields }    champ manquant ou invalide
 * - 429 { error: 'too_many_requests' }           trop d'envois en une heure
 * - 503 { error: 'unavailable' }                 base injoignable : le site propose l'e-mail direct
 */
export function contactRouter(service: ContactService, options: ContactRouteOptions): Router {
  const router = Router();

  const limiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: options.maxPerHour,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: 'too_many_requests' },
  });

  router.post('/', limiter, async (req, res) => {
    const body: unknown = req.body;

    // Champ piège rempli : c'est un robot. On répond « envoyé » pour ne pas le renseigner,
    // mais rien n'est enregistré ni notifié.
    if (body && typeof body === 'object' && (body as Record<string, unknown>)[HONEYPOT_FIELD]) {
      res.status(201).json({ status: 'sent' });
      return;
    }

    const parsed = ContactInputSchema.safeParse(body ?? {});
    if (!parsed.success) {
      res.status(400).json({ error: 'validation_error', fields: fieldErrors(parsed.error) });
      return;
    }

    try {
      await service.submit(parsed.data);
      res.status(201).json({ status: 'sent' });
    } catch (error) {
      console.error('Enregistrement du message impossible :', error);
      res.status(503).json({ error: 'unavailable' });
    }
  });

  return router;
}
