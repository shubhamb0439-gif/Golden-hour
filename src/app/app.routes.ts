import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { SupabaseService } from './services/supabase.service';

export const authGuard = () => {
  const supabase = inject(SupabaseService);
  const router = inject(Router);

  if (supabase.currentUser) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};

export const homeGuard = async () => {
  const supabase = inject(SupabaseService);
  const router = inject(Router);

  if (supabase.currentUser) {
    const hasUploaded = await supabase.checkIfUserHasUploadedReport(supabase.currentUser.id);
    if (hasUploaded) {
      router.navigate(['/dashboard']);
      return false;
    }
  }

  return true;
};

export const routes: Routes = [
  {
    path: '',
    canActivate: [homeGuard],
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'signup',
    loadComponent: () => import('./pages/auth/signup/signup.component').then(m => m.SignupComponent)
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'upload-report',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/upload-report/upload-report.component').then(m => m.UploadReportComponent)
  },
  {
    path: 'lifestyle',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/lifestyle/lifestyle.component').then(m => m.LifestyleComponent)
  },
  {
    path: 'emergency',
    loadComponent: () => import('./pages/emergency/emergency.component').then(m => m.EmergencyComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
