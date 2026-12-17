import { type InferSchemaType, model, Schema } from 'mongoose';

/** Limites d'un message : les mêmes serviront à la validation de l'API et du formulaire */
export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  company: 120,
  messageMin: 10,
  message: 5000,
} as const;

/** Durée de conservation (RGPD) : MongoDB supprime seul les messages plus anciens */
export const RETENTION_DAYS = 365;

/** Adresse e-mail plausible : quelque chose@domaine.extension, sans espace */
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const contactSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: CONTACT_LIMITS.name },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: CONTACT_LIMITS.email,
      match: EMAIL_PATTERN,
    },
    company: { type: String, trim: true, maxlength: CONTACT_LIMITS.company },
    message: {
      type: String,
      required: true,
      trim: true,
      minlength: CONTACT_LIMITS.messageMin,
      maxlength: CONTACT_LIMITS.message,
    },
    /** Langue de la page d'où vient le message */
    lang: { type: String, enum: ['fr', 'en'], default: 'fr' },
    /** Suivi : nouveau tant que Malek ne l'a pas traité */
    status: { type: String, enum: ['new', 'read'], default: 'new' },
    createdAt: { type: Date, default: Date.now, expires: RETENTION_DAYS * 24 * 60 * 60 },
  },
  // Pas d'adresse IP ni de donnée technique : seulement ce que le visiteur a écrit
  { collection: 'messages', versionKey: false },
);

// Lister rapidement les nouveaux messages, du plus récent au plus ancien
contactSchema.index({ status: 1, createdAt: -1 });

export type ContactMessage = InferSchemaType<typeof contactSchema>;
export const Contact = model('Contact', contactSchema);
