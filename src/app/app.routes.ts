import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.page').then(m => m.HomePage),
    title: "L'Oliveto — Psicologia e Benessere"
  },
  {
    path: 'spazi',
    loadComponent: () => import('./pages/spazi/spazi.page').then(m => m.SpaziPage),
    title: "I Miei Spazi — L'Oliveto"
  },
  {
    path: 'contatti',
    loadComponent: () => import('./pages/contatti/contatti.page').then(m => m.ContattiPage),
    title: "Contatti e Prenotazioni — L'Oliveto"
  },
  {
    path: 'privacy-policy',
    loadComponent: () => import('./pages/privacy-policy/privacy-policy.page').then(m => m.PrivacyPolicyPage),
    title: "Privacy Policy — L'Oliveto"
  },
  {
    path: 'cookie-policy',
    loadComponent: () => import('./pages/cookie-policy/cookie-policy.page').then(m => m.CookiePolicyPage),
    title: "Cookie Policy — L'Oliveto"
  },
  {
    path: '**',
    redirectTo: ''
  }
];
