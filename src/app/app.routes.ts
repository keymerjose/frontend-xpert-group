import { Routes } from '@angular/router';
import { AuthGuard } from '@core/guards/auth';
import { GuestGuard } from '@core/guards/guest';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent),
    canActivate: [AuthGuard] // ⭐ Protegida con AuthGuard
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/components/register/register.component').then(m => m.RegisterComponent),
    canActivate: [GuestGuard] // ⭐ Solo invitados
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/components/login/login.component').then(m => m.LoginComponent),
    canActivate: [GuestGuard] // ⭐ Solo invitados
  },
  {
    path: 'cats',
    loadChildren: () => import('./features/cats/cats.routes').then(r => r.catsRoutes),
    canActivate: [AuthGuard] // ⭐ Protegida con AuthGuard
  },
  {
    path: 'profile',
    loadComponent: () => import('./features/auth/components/profile/profile.component').then(m => m.ProfileComponent),
    canActivate: [AuthGuard] // ⭐ Protegida con AuthGuard
  },
  {
    path: '**',
    loadComponent: () => import('./shared/components/not-found/not-found.component').then(m => m.NotFoundComponent)
  }
];