import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then(m => m.Home)
  },
  {
    path: 'login',
    loadChildren: () => import('./features/auth/auth-module').then(m => m.AuthModule)
  },
  {
    path: 'register',
    loadChildren: () => import('./features/auth/auth-module').then(m => m.AuthModule)
  },
  {
    path: 'products',
    loadChildren: () => import('./features/products/products-module').then(m => m.ProductsModule)
  },
  {
    path: 'admin',
    loadChildren: () => import('./features/admin/admin-module').then(m => m.AdminModule)
  },
  {
    path: 'seller-dashboard',
    loadComponent: () => import('./features/products/seller-dashboard/seller-dashboard').then(m => m.SellerDashboard)
  },
  {
    path: 'seller-notifications',
    loadComponent: () => import('./features/products/seller-notifications/seller-notifications').then(m => m.SellerNotifications)
  },
  {
    path: 'seller-products',
    loadComponent: () => import('./features/products/seller-products/seller-products').then(m => m.SellerProducts)
  },
  {
    path: 'products/seller/:sellerId',
    loadChildren: () => import('./features/products/products-module').then(m => m.ProductsModule)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
