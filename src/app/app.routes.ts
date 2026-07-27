import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'observable',
    loadComponent: () =>
      import('./main/main.component').then((c) => c.MainComponent),
  },
  {
    path: 'from-event',
    loadComponent: () =>
      import('./main/fromevent/fromevent.component').then(
        (c) => c.FromeventComponent,
      ),
  },
  {
    path: 'timer-interval',
    loadComponent: () =>
      import('./main/timer/timer.component').then((c) => c.TimerComponent),
  },
  {
    path: 'promise',
    loadComponent: () =>
      import('./promise/promise.component').then((c) => c.PromiseComponent),
  },
  {
    path: '**',
    redirectTo: 'promise',
  },
];
