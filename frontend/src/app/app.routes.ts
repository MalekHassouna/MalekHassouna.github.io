import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Cv } from './pages/cv/cv';
import { Legal } from './pages/legal/legal';
import { NotFound } from './pages/not-found/not-found';
import { FR } from './i18n/fr';
import { EN } from './i18n/en';

// Français à la racine, anglais sous /en : chaque langue a sa propre adresse (partage, référencement).
// Les chemins doivent rester identiques à PAGE_PATHS (i18n/content.ts).
export const routes: Routes = [
  { path: '', component: Home, title: FR.meta.homeTitle },
  { path: 'cv', component: Cv, title: FR.meta.cvTitle },
  { path: 'mentions-legales', component: Legal, title: FR.meta.legalTitle },
  { path: 'en', component: Home, title: EN.meta.homeTitle },
  { path: 'en/cv', component: Cv, title: EN.meta.cvTitle },
  { path: 'en/legal-notice', component: Legal, title: EN.meta.legalTitle },
  { path: 'en/**', component: NotFound, title: EN.meta.notFoundTitle },
  { path: '**', component: NotFound, title: FR.meta.notFoundTitle },
];
