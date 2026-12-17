import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Cv } from './pages/cv/cv';
import { FR } from './i18n/fr';
import { EN } from './i18n/en';

// Français à la racine, anglais sous /en : chaque langue a sa propre adresse (partage, référencement).
export const routes: Routes = [
  { path: '', component: Home, title: FR.meta.homeTitle },
  { path: 'cv', component: Cv, title: FR.meta.cvTitle },
  { path: 'en', component: Home, title: EN.meta.homeTitle },
  { path: 'en/cv', component: Cv, title: EN.meta.cvTitle },
  { path: '**', redirectTo: '' },
];
