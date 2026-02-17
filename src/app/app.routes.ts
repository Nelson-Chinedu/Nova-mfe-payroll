import { Routes } from '@angular/router';
import { EmptyRouteComponent } from './empty-route/empty-route.component';
import { Payroll } from './components/payroll/payroll';

export const routes: Routes = [
  {
    path: 'payroll',
    component: Payroll,
  },
  { path: '**', component: EmptyRouteComponent },
];
