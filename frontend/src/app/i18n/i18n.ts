import { DOCUMENT } from '@angular/common';
import { computed, effect, inject, Service, signal } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { Content, Lang, OG_IMAGES, Page, PAGE_PATHS, SITE_URL } from './content';
import { EN } from './en';
import { FR } from './fr';

const CONTENT: Record<Lang, Content> = { fr: FR, en: EN };

/** Langue d'une URL : tout ce qui commence par /en est en anglais, le reste en français. */
export function langFromUrl(url: string): Lang {
  return /^\/en(\/|$|[?#])/.test(url) ? 'en' : 'fr';
}

/** Page affichée pour un chemin (sans ancre ni paramètres) */
export function pageFromPath(path: string): Page {
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path;
  for (const [page, paths] of Object.entries(PAGE_PATHS)) {
    if (paths.fr === clean || paths.en === clean) return page as Page;
  }
  return 'notFound';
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
  readonly page = computed(() => pageFromPath(this.path()));

  readonly home = computed(() => PAGE_PATHS.home[this.lang()]);
  readonly cvPage = computed(() => PAGE_PATHS.cv[this.lang()]);
  readonly legalPage = computed(() => PAGE_PATHS.legal[this.lang()]);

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

    // Adresses absolues (canonique, versions linguistiques, aperçu) : actives quand SITE_URL est connue
    effect(() => {
      const page = this.page();
      if (!SITE_URL) return;
      const head = this.document.head;
      head.querySelectorAll('link[data-seo]').forEach((l) => l.remove());
      if (page === 'notFound') return;
      const link = (attrs: Record<string, string>) => {
        const el = this.document.createElement('link');
        Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
        el.setAttribute('data-seo', '');
        head.appendChild(el);
      };
      // Adresse finale servie par GitHub Pages : les pages sont des dossiers, donc avec « / » final
      // (sans lui, GitHub redirige ; Google préfère l'adresse définitive)
      const url = (lang: Lang) => SITE_URL + PAGE_PATHS[page][lang].replace(/^(\/.+?)\/?$/, '$1/');
      link({ rel: 'canonical', href: url(this.lang()) });
      link({ rel: 'alternate', hreflang: 'fr', href: url('fr') });
      link({ rel: 'alternate', hreflang: 'en', href: url('en') });
      link({ rel: 'alternate', hreflang: 'x-default', href: url('fr') });
      this.meta.updateTag({ property: 'og:url', content: url(this.lang()) });
      this.meta.updateTag({
        property: 'og:image',
        content: `${SITE_URL}/${OG_IMAGES[this.lang()]}`,
      });
      this.meta.updateTag({ property: 'og:image:width', content: '1200' });
      this.meta.updateTag({ property: 'og:image:height', content: '630' });
      this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    });
  }

  /** Même page, dans l'autre langue */
  pathIn(lang: Lang): string {
    const page = this.page();
    return PAGE_PATHS[page === 'notFound' ? 'home' : page][lang];
  }

  /** Vrai si l'on est sur la page d'accueil (dans une langue ou l'autre) */
  onHome(): boolean {
    return this.page() === 'home';
  }
}
