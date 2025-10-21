import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'basic',
    title: 'Pipes Básicos',
    loadComponent: () => import('./pages/basic-p/basic-p')
  },
  {
    path: 'numbers',
    title: 'Pipes De Numeros',
    loadComponent: () => import('./pages/numbers-p/numbers-p')
  },
  {
    path: 'uncommon',
    title: 'Pipes Pocos Comunes',
    loadComponent: () => import('./pages/uncommon-p/uncommon-p')
  },
  {
    path: 'custom',
    title: 'Pipes Personalizados',
    loadComponent: () => import('./pages/custom-p/custom-p')
  },{
    path: '**',
    redirectTo: 'basic',
  }
];
