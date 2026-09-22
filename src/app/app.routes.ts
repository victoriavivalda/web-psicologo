import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.page').then(m => m.HomePage),
    title: 'NAV.HOME' // Maps dynamically to your translation file
  },
  {
    path: 'spazi',
    loadComponent: () => import('./pages/spazi/spazi.page').then(m => m.SpaziPage),
    title: 'SPAZI.TITLE' // Maps dynamically to your clean title translation
  },
  {
    path: 'contatti',
    loadComponent: () => import('./pages/contatti/contatti.page').then(m => m.ContattiPage),
    title: 'CONTATTI.TITLE' // Maps dynamically to your contact title
  },
  {
    path: 'privacy-policy',
    loadComponent: () => import('./pages/privacy-policy/privacy-policy.page').then(m => m.PrivacyPolicyPage),
    title: 'PRIVACY.TITLE'
  },
  {
    path: 'cookie-policy',
    loadComponent: () => import('./pages/cookie-policy/cookie-policy.page').then(m => m.CookiePolicyPage),
    title: 'COOKIE.TITLE'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
