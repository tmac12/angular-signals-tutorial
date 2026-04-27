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
    path: 'side-effects',
    loadComponent: () => import('./side-effects/side-effects.component').then(m => m.SideEffectsComponent)
  },
  {
    path: 'inputs-demo',
    loadComponent: () => import('./inputs-demo/inputs-demo.component').then(m => m.InputsDemoComponent)
  },
  {
    path: 'model-demo',
    loadComponent: () => import('./model-demo/model-demo.component').then(m => m.ModelDemoComponent)
  },
  {
    path: 'state-management',
    loadComponent: () => import('./state-management/state-management.component').then(m => m.StateManagementComponent)
  },
  {
    path: 'rxjs-wins',
    loadComponent: () => import('./rxjs-wins/rxjs-wins.component').then(m => m.RxjsWinsComponent)
  },
  {
    path: '',
    redirectTo: 'signals-vs-observables',
    pathMatch: 'full'
  }
];
