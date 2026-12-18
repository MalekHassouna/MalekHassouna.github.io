import { describe, expect, it, vi } from 'vitest';
import { loadConfig } from '../src/config.js';
import type { ContactInput } from '../src/contact/contact.schema.js';
import {
  createEmailNotifier,
  escapeHtml,
  formatNotification,
  mailSettings,
  oneLine,
} from '../src/mail/mailer.js';

const message: ContactInput = {
  name: 'Julie Martin',
  email: 'julie.martin@entreprise.fr',
  company: 'Airbus',
  message: 'Bonjour Malek,\nvotre profil nous intéresse.',
  lang: 'en',
};
const date = new Date('2026-12-17T09:30:00Z');

describe('E-mail de notification', () => {
  it('résume le message dans le sujet, le texte et le HTML', () => {
    const n = formatNotification(message, date);
    expect(n.subject).toBe('Portfolio · Nouveau message de Julie Martin (Airbus)');
    expect(n.text).toContain('E-mail : julie.martin@entreprise.fr');
    expect(n.text).toContain('version anglais du site');
    expect(n.text).toContain('10:30'); // heure de Paris
    expect(n.html).toContain('Bonjour Malek,\nvotre profil');
  });

  it('neutralise le HTML écrit par le visiteur', () => {
    const n = formatNotification(
      { ...message, name: '<img src=x onerror=alert(1)>', message: '<script>vol()</script> & co' },
      date,
    );
    expect(n.html).not.toContain('<script>');
    expect(n.html).not.toContain('<img src=x');
    expect(n.html).toContain('&lt;script&gt;vol()&lt;/script&gt; &amp; co');
    expect(escapeHtml(`"'`)).toBe('&quot;&#39;');
  });

  it('empêche l’injection d’en-têtes par un retour à la ligne dans le nom', () => {
    const n = formatNotification({ ...message, name: 'Julie\r\nBcc: pirate@exemple.com' }, date);
    expect(n.subject).not.toMatch(/[\r\n]/);
    expect(oneLine('a\r\n\tb\u0000c')).toBe('a b c');
  });

  it('envoie à Malek, avec « Répondre » vers le visiteur', async () => {
    const sendMail = vi.fn().mockResolvedValue({});
    const notifier = createEmailNotifier(
      { sendMail },
      { from: 'notif@exemple.fr', to: 'malek@exemple.fr' },
      () => date,
    );
    await notifier.notify(message);
    expect(sendMail).toHaveBeenCalledOnce();
    expect(sendMail.mock.calls[0]?.[0]).toMatchObject({
      from: { name: 'Portfolio Malek Hassouna', address: 'notif@exemple.fr' },
      to: 'malek@exemple.fr',
      replyTo: { name: 'Julie Martin', address: 'julie.martin@entreprise.fr' },
    });
  });
});

describe('Configuration e-mail', () => {
  it('reste désactivée sans identifiants (développement)', () => {
    expect(mailSettings(loadConfig({ SMTP_USER: '', SMTP_PASS: '' }))).toBeNull();
  });

  it('retire les espaces du mot de passe et envoie par défaut à SMTP_USER', () => {
    const settings = mailSettings(
      loadConfig({ SMTP_USER: 'notif@gmail.com', SMTP_PASS: 'abcd efgh ijkl mnop' }),
    );
    expect(settings).toMatchObject({
      pass: 'abcdefghijklmnop',
      from: 'notif@gmail.com',
      to: 'notif@gmail.com',
      host: 'smtp.gmail.com',
      port: 465,
    });
  });

  it('exige les identifiants et le HTTPS en production', () => {
    expect(() =>
      loadConfig({ NODE_ENV: 'production', CORS_ORIGINS: 'https://exemple.fr' }),
    ).toThrow(/SMTP_USER et SMTP_PASS sont obligatoires/);
    expect(() =>
      loadConfig({
        NODE_ENV: 'production',
        CORS_ORIGINS: 'http://exemple.fr',
        SMTP_USER: 'a@gmail.com',
        SMTP_PASS: 'x',
      }),
    ).toThrow(/non HTTPS/);
    expect(
      loadConfig({
        NODE_ENV: 'production',
        CORS_ORIGINS: 'https://exemple.fr',
        SMTP_USER: 'a@gmail.com',
        SMTP_PASS: 'x',
      }).NODE_ENV,
    ).toBe('production');
  });
});
