import { z } from 'zod';
import { CONTACT_LIMITS } from './contact.model.js';

/**
 * Règles de validation d'un message reçu par l'API.
 * Les champs inconnus sont ignorés ; les espaces autour des valeurs sont retirés.
 */
export const ContactInputSchema = z.object({
  name: z.string().trim().min(1).max(CONTACT_LIMITS.name),
  email: z.string().trim().toLowerCase().pipe(z.email().max(CONTACT_LIMITS.email)),
  // Facultatif : une chaîne vide équivaut à « non renseigné »
  company: z
    .string()
    .trim()
    .max(CONTACT_LIMITS.company)
    .optional()
    .transform((value) => value || undefined),
  message: z.string().trim().min(CONTACT_LIMITS.messageMin).max(CONTACT_LIMITS.message),
  lang: z.enum(['fr', 'en']).default('fr'),
});

export type ContactInput = z.infer<typeof ContactInputSchema>;

/** Nom du champ piège : invisible pour les humains, rempli par les robots */
export const HONEYPOT_FIELD = 'website';

/** Erreur par champ, simple à traduire côté site */
export type FieldError = 'required' | 'invalid' | 'too_short' | 'too_long';

/** Transforme les erreurs de Zod en { champ: code } (une erreur par champ, la première) */
export function fieldErrors(error: z.ZodError): Record<string, FieldError> {
  const fields: Record<string, FieldError> = {};
  for (const issue of error.issues) {
    const field = String(issue.path[0] ?? 'body');
    if (fields[field]) continue;
    if (issue.code === 'invalid_type' && issue.input === undefined) fields[field] = 'required';
    else if (issue.code === 'too_small')
      fields[field] = issue.input === '' || issue.minimum === 1 ? 'required' : 'too_short';
    else if (issue.code === 'too_big') fields[field] = 'too_long';
    else fields[field] = 'invalid';
  }
  return fields;
}
