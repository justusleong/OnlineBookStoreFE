import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/books', pathMatch: 'full' },
  { path: 'register', loadComponent: () => import('./auth/register.component').then(m => m.RegisterComponent) },
  { path: 'login', loadComponent: () => import('./auth/login.component').then(m => m.LoginComponent) },
  { path: 'books', loadComponent: () => import('./books/list.component').then(m => m.BookListComponent) },
  { path: 'book/:id', loadComponent: () => import('./books/details.component').then(m => m.BookDetailsComponent) },
  { path: 'cart', loadComponent: () => import('./cart/cart.component').then(m => m.CartComponent) },
  { path: 'checkout', loadComponent: () => import('./checkout/checkout.component').then(m => m.CheckoutComponent) },
  { path: 'payment', loadComponent: () => import('./payment/payment.component').then(m => m.PaymentComponent) },
  { path: 'orders', loadComponent: () => import('./orders/history.component').then(m => m.OrderHistoryComponent) },

  { path: 'admin', loadComponent: () => import('./admin/admin-shell.component').then(m => m.AdminShellComponent) },
  { path: 'admin/books', loadComponent: () => import('./admin/manage-books.component').then(m => m.AdminManageBooksComponent) },
  { path: 'admin/categories', loadComponent: () => import('./admin/manage-categories.component').then(m => m.AdminManageCategoriesComponent) },
  { path: 'admin/orders', loadComponent: () => import('./admin/manage-orders.component').then(m => m.AdminManageOrdersComponent) },
  { path: 'admin/users', loadComponent: () => import('./admin/manage-users.component').then(m => m.AdminManageUsersComponent) },

  { path: '**', redirectTo: '/books' }
];
