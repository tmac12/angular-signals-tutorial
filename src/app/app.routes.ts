import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'signals-vs-observables',
    loadComponent: () => import('./signals-vs-observables/signals-vs-observables.component').then(m => m.SignalsVsObservablesComponent)
  },
  {
    path: 'observable-errors',
    loadComponent: () => import('./observable-errors/observable-errors.component').then(m => m.ObservableErrorsComponent)
  },
  {
    path: 'http-with-signals',
    loadComponent: () => import('./http-with-signals/http-with-signals.component').then(m => m.HttpWithSignalsComponent)
  },
  {
    path: '',
    redirectTo: 'signals-vs-observables',
    pathMatch: 'full'
  }
];
