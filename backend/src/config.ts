import { z } from 'zod';

/**
 * Variables d'environnement, vérifiées au démarrage :
 * une valeur manquante ou invalide arrête l'API avec un message clair,
 * au lieu de provoquer une erreur plus tard.
 */
const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  CORS_ORIGINS: z
    .string()
    .default('http://localhost:4200,http://localhost:4300')
    .transform((value) =>
      value
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean),
    )
    .pipe(z.array(z.url()).min(1)),
  MONGODB_URI: z
    .string()
    .regex(/^mongodb(\+srv)?:\/\//, 'doit commencer par mongodb:// ou mongodb+srv://')
    .default('mongodb://127.0.0.1:27017/portfolio'),
  /** Nombre de proxys devant l'API (0 en local, 1 chez la plupart des hébergeurs) */
  TRUST_PROXY: z.coerce.number().int().min(0).max(5).default(0),
  /** Anti-spam : envois de messages autorisés par visiteur et par heure */
  CONTACT_MAX_PER_HOUR: z.coerce.number().int().min(1).max(100).default(5),
});

export type Config = z.infer<typeof EnvSchema>;

export function loadConfig(env: NodeJS.ProcessEnv = process.env): Config {
  const result = EnvSchema.safeParse(env);
  if (!result.success) {
    throw new Error(`Configuration invalide :\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}
