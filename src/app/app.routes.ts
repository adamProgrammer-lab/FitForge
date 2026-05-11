import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'auth/login',
  },
  {
    path: 'auth/login',
    loadComponent: () =>
      import('./pages/auth/login.page').then((module) => module.LoginPage),
  },
  {
    path: 'auth/register',
    loadComponent: () =>
      import('./pages/auth/register.page').then((module) => module.RegisterPage),
  },
  {
    path: 'tabs',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/tabs/tabs.page').then((module) => module.TabsPage),
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/dashboard/dashboard.page').then((module) => module.DashboardPage),
      },
      {
        path: 'train',
        loadComponent: () =>
          import('./pages/routines/routines.page').then((module) => module.RoutinesPage),
      },
      {
        path: 'progress',
        loadComponent: () =>
          import('./pages/progress/progress.page').then((module) => module.ProgressPage),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./pages/profile/profile.page').then((module) => module.ProfilePage),
      },
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard',
      },
    ],
  },
  {
    path: 'exercises',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/exercises/exercises.page').then((module) => module.ExercisesPage),
  },
  {
    path: 'routines',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/routines/routines.page').then((module) => module.RoutinesPage),
  },
  {
    path: 'workout/:routineId',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/workout/workout.page').then((module) => module.WorkoutPage),
  },
  {
    path: '**',
    redirectTo: 'auth/login',
  },
];
