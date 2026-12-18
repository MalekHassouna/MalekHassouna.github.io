import nodemailer, { type Transporter } from 'nodemailer';
import type { Config } from '../config.js';
import type { ContactInput } from '../contact/contact.schema.js';
import type { ContactNotifier } from '../contact/contact.service.js';

export interface MailSettings {
  host: string;
  port: number;
  user: string;
  pass: string;
  from: string;
  to: string;
}

/** Réglages d'envoi, ou null si la notification par e-mail n'est pas configurée */
export function mailSettings(config: Config): MailSettings | null {
  if (!config.SMTP_USER || !config.SMTP_PASS) return null;
  return {
    host: config.SMTP_HOST,
    port: config.SMTP_PORT,
    user: config.SMTP_USER,
    pass: config.SMTP_PASS,
    from: config.MAIL_FROM ?? config.SMTP_USER,
    to: config.MAIL_TO ?? config.SMTP_USER,
  };
}

/** Connexion SMTP chiffrée, avec des délais courts : une panne de Gmail ne bloque pas l'API */
export function createSmtpTransport(settings: MailSettings): Transporter {
  return nodemailer.createTransport({
    host: settings.host,
    port: settings.port,
    secure: settings.port === 465, // TLS dès la connexion (465) ; sinon STARTTLS (587)
    requireTLS: true,
    auth: { user: settings.user, pass: settings.pass },
    tls: { minVersion: 'TLSv1.2' },
    // Le site abandonne au bout de 15 s : l'envoi doit réussir ou échouer avant
    connectionTimeout: 5_000,
    greetingTimeout: 5_000,
    socketTimeout: 8_000,
  });
}

/** Texte sur une seule ligne, sans caractères de contrôle (sujet et noms d'e-mail) */
export function oneLine(value: string): string {
  return value
    .replace(/[\u0000-\u001f\u007f]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Neutralise le HTML écrit par le visiteur : il s'affiche comme du texte, jamais comme du code */
export function escapeHtml(value: string): string {
  return value.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] ?? c,
  );
}

const LANG_LABEL = { fr: 'français', en: 'anglais' } as const;

/** Contenu de l'e-mail de notification (sujet, texte brut et HTML) */
export function formatNotification(message: ContactInput, receivedAt: Date) {
  const name = oneLine(message.name);
  const company = message.company ? oneLine(message.company) : undefined;
  const date = receivedAt.toLocaleString('fr-FR', {
    dateStyle: 'full',
    timeStyle: 'short',
    timeZone: 'Europe/Paris',
  });
  const subject = `Portfolio · Nouveau message de ${name}${company ? ` (${company})` : ''}`.slice(
    0,
    180,
  );

  const rows: [string, string][] = [
    ['Nom', name],
    ['E-mail', message.email],
    ['Entreprise', company ?? 'non renseignée'],
    ['Page', `version ${LANG_LABEL[message.lang]} du site`],
    ['Reçu le', date],
  ];

  const text = [
    'Nouveau message reçu depuis le formulaire de contact du portfolio.',
    '',
    ...rows.map(([label, value]) => `${label} : ${value}`),
    '',
    'Message :',
    message.message,
    '',
    `Pour répondre : ${message.email}`,
  ].join('\n');

  const html = `<!doctype html>
<html lang="fr"><body style="margin:0;padding:24px;background:#f5f7fa;font-family:Arial,sans-serif;color:#0f1f35">
  <div style="max-width:620px;margin:0 auto;background:#fff;border:1px solid #dbe2ea;border-radius:12px;padding:24px">
    <p style="margin:0 0 4px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#925a05">Portfolio · formulaire de contact</p>
    <h1 style="margin:0 0 20px;font-size:20px">Nouveau message de ${escapeHtml(name)}</h1>
    <table style="width:100%;border-collapse:collapse;font-size:14px">
      ${rows
        .map(
          ([label, value]) =>
            `<tr><td style="padding:6px 12px 6px 0;color:#56677d;white-space:nowrap;vertical-align:top">${label}</td><td style="padding:6px 0">${escapeHtml(value)}</td></tr>`,
        )
        .join('\n      ')}
    </table>
    <div style="margin-top:20px;padding:16px;background:#f5f7fa;border-left:3px solid #925a05;border-radius:6px;font-size:15px;line-height:1.6;white-space:pre-wrap">${escapeHtml(message.message)}</div>
    <p style="margin:20px 0 0;font-size:13px;color:#56677d">Pour répondre : ${escapeHtml(message.email)}</p>
  </div>
</body></html>`;

  return { subject, text, html };
}

/** Notification par e-mail. « Répondre » s'adresse directement au visiteur. */
export function createEmailNotifier(
  transport: Pick<Transporter, 'sendMail'>,
  settings: Pick<MailSettings, 'from' | 'to'>,
  now: () => Date = () => new Date(),
): ContactNotifier {
  return {
    async notify(message) {
      const { subject, text, html } = formatNotification(message, now());
      await transport.sendMail({
        from: { name: 'Portfolio Malek Hassouna', address: settings.from },
        to: settings.to,
        replyTo: { name: oneLine(message.name), address: message.email },
        subject,
        text,
        html,
      });
    },
  };
}

/** Sans configuration e-mail (développement) : une ligne dans la console, sans le contenu */
export const consoleNotifier: ContactNotifier = {
  async notify(message) {
    console.log(`Nouveau message de ${oneLine(message.name)} (notification e-mail non configurée)`);
  },
};

/** Notifier e-mail si SMTP est configuré, sinon console (développement uniquement : voir config.ts) */
export function createNotifier(config: Config): ContactNotifier {
  const settings = mailSettings(config);
  return settings ? createEmailNotifier(createSmtpTransport(settings), settings) : consoleNotifier;
}
