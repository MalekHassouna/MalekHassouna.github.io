import { isPlatformBrowser, ViewportScroller } from '@angular/common';
import { provideHttpClient, withFetch } from '@angular/common/http';
import {
  ApplicationConfig,
  inject,
  isDevMode,
  PLATFORM_ID,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import {
  NavigationEnd,
  provideRouter,
  Router,
  Scroll,
  withInMemoryScrolling,
} from '@angular/router';
import { routes } from './app.routes';
import { API_URL } from './i18n/content';
import { I18n } from './i18n/i18n';
import { API_BASE_URL } from './services/contact-api';
import { goToSection, navHeight } from './shared/scroll';

/**
 * Défilement et focus après chaque navigation :
 * - le défilement vers une ancre s'arrête sous la barre collante ;
 * - une fois les polices chargées, la position est réalignée (la mise en page peut bouger)
 *   et le focus clavier est placé sur la section atteinte ;
 * - sur un changement de page sans ancre, le focus revient au contenu principal.
 */
function setUpNavigation(): void {
  const scroller = inject(ViewportScroller);
  const router = inject(Router);
  inject(I18n); // la langue suit l'URL dès le démarrage
  if (!isPlatformBrowser(inject(PLATFORM_ID))) return;

  scroller.setOffset(() => [0, navHeight()]);

  let firstNavigation = true;
  router.events.subscribe((e) => {
    if (e instanceof Scroll && e.anchor) {
      const anchor = e.anchor;
      const fontsReady = document.fonts?.ready ?? Promise.resolve();
      fontsReady.then(() => requestAnimationFrame(() => goToSection(anchor)));
    }
    if (e instanceof NavigationEnd) {
      const hasFragment = e.urlAfterRedirects.includes('#');
      if (!firstNavigation && !hasFragment) {
        document.getElementById('contenu')?.focus({ preventScroll: true });
      }
      firstNavigation = false;
    }
  });
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Appels à l'API (formulaire de contact) avec fetch, compatible avec le pré-rendu
    provideHttpClient(withFetch()),
    // En production, l'API est sur Vercel ; en développement, /api est relayé vers l'API locale
    { provide: API_BASE_URL, useFactory: () => (isDevMode() ? '' : API_URL) },
    provideRouter(
      routes,
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
    ),
    provideAppInitializer(setUpNavigation),
    // Les pages sont pré-rendues au build : Angular reprend le HTML existant au lieu de le recréer
    provideClientHydration(withEventReplay()),
  ],
};
