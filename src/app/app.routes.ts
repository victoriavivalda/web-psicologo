import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.page').then(m => m.HomePage),
    title: "L'Oliveto — Psicologia e Benessere" // Base meta title for Italian SSR engines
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
    path: '**',
    redirectTo: ''
  }
];
