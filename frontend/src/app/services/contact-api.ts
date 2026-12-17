import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, InjectionToken, Service } from '@angular/core';
import { firstValueFrom, timeout } from 'rxjs';
import type { Lang } from '../i18n/content';

/**
 * Adresse de l'API. Vide par défaut : le site appelle /api sur son propre domaine
 * (en développement, le serveur Angular relaie /api vers http://localhost:3000, voir proxy.conf.json).
 * Si l'API est mise en ligne sur un autre domaine, fournir ce jeton dans app.config.ts.
 */
export const API_BASE_URL = new InjectionToken<string>('API_BASE_URL', { factory: () => '' });

/** Mêmes limites que l'API (backend/src/contact/contact.model.ts) */
export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  company: 120,
  messageMin: 10,
  message: 5000,
} as const;

export type ContactField = 'name' | 'email' | 'company' | 'message';

export interface ContactPayload {
  name: string;
  email: string;
  company: string;
  message: string;
  lang: Lang;
  /** Champ piège : toujours vide pour un humain */
  website: string;
}

export type ContactResult =
  | { status: 'sent' }
  | { status: 'invalid'; fields: Partial<Record<ContactField, string>> }
  | { status: 'rate_limited' }
  | { status: 'unavailable' };

/** Envoi d'un message du formulaire de contact à l'API Node.js */
@Service()
export class ContactApi {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  async send(payload: ContactPayload): Promise<ContactResult> {
    try {
      await firstValueFrom(
        // Au-delà de 15 s, on abandonne : le visiteur se voit proposer l'e-mail direct
        this.http.post(`${this.baseUrl}/api/contact`, payload).pipe(timeout(15_000)),
      );
      return { status: 'sent' };
    } catch (error) {
      if (error instanceof HttpErrorResponse) {
        if (error.status === 400 && error.error?.fields) {
          return { status: 'invalid', fields: error.error.fields };
        }
        if (error.status === 429) return { status: 'rate_limited' };
      }
      // Réseau coupé, délai dépassé, API ou base indisponible
      return { status: 'unavailable' };
    }
  }
}
