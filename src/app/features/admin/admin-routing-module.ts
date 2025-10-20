import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminDashboard } from './admin-dashboard/admin-dashboard';
import { adminGuard } from '../../core/admin-guard';

const routes: Routes = [
  {
    path: '',
    component: AdminDashboard,
    canActivate: [adminGuard]
  },
  {
    path: 'products',
    loadComponent: () => import('./admin-products/admin-products').then(m => m.AdminProducts),
    canActivate: [adminGuard]
  },
  {
    path: 'statistics',
    component: AdminDashboard, // Utilise le même composant avec un paramètre
    canActivate: [adminGuard]
  },
  {
    path: 'dashboard',
    redirectTo: '',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
