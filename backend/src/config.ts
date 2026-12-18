import { z } from 'zod';

/** Variable facultative : une ligne vide dans .env (« SMTP_USER= ») vaut « non renseignée » */
const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess((value) => (value === '' ? undefined : value), schema.optional());

/**
 * Variables d'environnement, vérifiées au démarrage :
 * une valeur manquante ou invalide arrête l'API avec un message clair,
 * au lieu de provoquer une erreur plus tard.
 */
const EnvSchema = z
  .object({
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
    /**
     * Base MongoDB facultative. Sans elle, les messages sont seulement transmis par e-mail
     * (choix retenu en production : aucune donnée personnelle stockée côté serveur).
     * En développement, la base Docker locale est utilisée par défaut.
     */
    MONGODB_URI: optional(
      z.string().regex(/^mongodb(\+srv)?:\/\//, 'doit commencer par mongodb:// ou mongodb+srv://'),
    ),
    /** Nombre de proxys devant l'API (0 en local, 1 chez la plupart des hébergeurs) */
    TRUST_PROXY: z.coerce.number().int().min(0).max(5).default(0),
    /** Anti-spam : envois de messages autorisés par visiteur et par heure */
    CONTACT_MAX_PER_HOUR: z.coerce.number().int().min(1).max(100).default(5),

    // Notification par e-mail (Gmail : mot de passe d'application, jamais le mot de passe du compte)
    SMTP_HOST: z.string().default('smtp.gmail.com'),
    SMTP_PORT: z.coerce.number().int().min(1).max(65535).default(465),
    SMTP_USER: optional(z.email()),
    // Google affiche le mot de passe d'application par groupes de 4 lettres : on retire les espaces
    SMTP_PASS: optional(z.string().transform((value) => value.replace(/\s+/g, ''))),
    /** Expéditeur des notifications (par défaut : SMTP_USER) */
    MAIL_FROM: optional(z.email()),
    /** Destinataire des notifications (par défaut : SMTP_USER) */
    MAIL_TO: optional(z.email()),
  })
  .superRefine((env, ctx) => {
    if (env.NODE_ENV !== 'production') return;
    // En ligne, aucune notification ne doit être perdue : la configuration e-mail est obligatoire
    if (!env.SMTP_USER || !env.SMTP_PASS) {
      ctx.addIssue({
        code: 'custom',
        path: ['SMTP_USER'],
        message: 'SMTP_USER et SMTP_PASS sont obligatoires en production',
      });
    }
    // En ligne, le site est servi en HTTPS : toute autre origine autorisée serait une erreur
    for (const origin of env.CORS_ORIGINS) {
      if (!origin.startsWith('https://')) {
        ctx.addIssue({
          code: 'custom',
          path: ['CORS_ORIGINS'],
          message: `origine non HTTPS interdite en production : ${origin}`,
        });
      }
    }
  })
  .transform((env) =>
    env.MONGODB_URI || env.NODE_ENV !== 'development'
      ? env
      : { ...env, MONGODB_URI: 'mongodb://127.0.0.1:27017/portfolio' },
  );

export type Config = z.infer<typeof EnvSchema>;

export function loadConfig(env: NodeJS.ProcessEnv = process.env): Config {
  // Sur Vercel (variable VERCEL présente), on est en production même sans NODE_ENV :
  // définir NODE_ENV=production dans Vercel empêcherait l'installation des outils de construction
  // (typecheck, tests). Ainsi, les vérifications de production s'appliquent toujours en ligne.
  const input = env.NODE_ENV || !env.VERCEL ? env : { ...env, NODE_ENV: 'production' };
  const result = EnvSchema.safeParse(input);
  if (!result.success) {
    throw new Error(`Configuration invalide :\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}
