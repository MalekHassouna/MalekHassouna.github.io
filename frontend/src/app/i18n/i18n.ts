import { DOCUMENT } from '@angular/common';
import { computed, effect, inject, Service, signal } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import type { Content, Lang } from './content';
import { EN } from './en';
import { FR } from './fr';

const CONTENT: Record<Lang, Content> = { fr: FR, en: EN };

/** Langue d'une URL : tout ce qui commence par /en est en anglais, le reste en français. */
export function langFromUrl(url: string): Lang {
  return /^\/en(\/|$|[?#])/.test(url) ? 'en' : 'fr';
}

/**
 * Langue du site, déduite de l'adresse :
 * - /, /cv          → français
 * - /en, /en/cv     → anglais
 * Met aussi à jour <html lang>, la description et les balises de partage.
 */
@Service()
export class I18n {
  private readonly router = inject(Router);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  /** Chemin courant (sans ancre ni paramètres) */
  private readonly path = signal(this.document.location.pathname);

  readonly lang = computed<Lang>(() => langFromUrl(this.path()));
  readonly t = computed(() => CONTENT[this.lang()]);
  readonly isCv = computed(() => /\/cv\/?$/.test(this.path()));

  readonly home = computed(() => (this.lang() === 'en' ? '/en' : '/'));
  readonly cvPage = computed(() => (this.lang() === 'en' ? '/en/cv' : '/cv'));

  constructor() {
    this.router.events.subscribe((e) => {
      if (e instanceof NavigationEnd) this.path.set(e.urlAfterRedirects.split(/[?#]/)[0]);
    });

    effect(() => {
      const t = this.t();
      this.document.documentElement.lang = t.lang;
      this.meta.updateTag({ name: 'description', content: t.meta.description });
      this.meta.updateTag({ property: 'og:locale', content: t.meta.ogLocale });
      this.meta.updateTag({ property: 'og:title', content: t.meta.homeTitle });
      this.meta.updateTag({ property: 'og:description', content: t.meta.description });
    });
  }

  /** Même page, dans l'autre langue */
  pathIn(lang: Lang): string {
    if (lang === 'en') return this.isCv() ? '/en/cv' : '/en';
    return this.isCv() ? '/cv' : '/';
  }

  /** Vrai si l'on est sur la page d'accueil (dans une langue ou l'autre) */
  onHome(): boolean {
    return !this.isCv();
  }
}
