import { RenderMode, ServerRoute } from '@angular/ssr';

/**
 * Pages générées en HTML complet au build (lisibles par Google et par les aperçus LinkedIn).
 * Toute autre adresse est rendue dans le navigateur, qui affiche la page 404.
 */
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'cv', renderMode: RenderMode.Prerender },
  { path: 'mentions-legales', renderMode: RenderMode.Prerender },
  { path: 'en', renderMode: RenderMode.Prerender },
  { path: 'en/cv', renderMode: RenderMode.Prerender },
  { path: 'en/legal-notice', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Client },
];
