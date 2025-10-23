import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { SupabaseService } from '../../../services/supabase.service';
import { HeaderComponent } from '../../../components/header/header.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, HeaderComponent],
  template: `
    <app-header></app-header>

    <div class="min-h-screen bg-gray-50 py-12 px-4">
      <div class="max-w-md mx-auto">
        <div class="bg-white p-8 rounded-2xl shadow-lg">
          <div class="text-center mb-8">
            <h1 class="text-3xl font-bold text-secondary mb-2">Welcome Back</h1>
            <p class="text-gray-600">Sign in to access your health dashboard</p>
          </div>

          @if (errorMessage) {
            <div class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6">
              {{ errorMessage }}
            </div>
          }

          @if (successMessage) {
            <div class="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl mb-6">
              {{ successMessage }}
            </div>
          }

          <form (ngSubmit)="handleLogin()" class="space-y-6">
            <div>
              <label class="block text-sm font-semibold text-secondary mb-2">Email</label>
              <input
                type="email"
                [(ngModel)]="email"
                name="email"
                required
                placeholder="your@email.com"
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary">
            </div>

            <div>
              <label class="block text-sm font-semibold text-secondary mb-2">Password</label>
              <input
                type="password"
                [(ngModel)]="password"
                name="password"
                required
                placeholder="••••••••"
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary">
            </div>

            <button
              type="submit"
              [disabled]="loading"
              class="w-full bg-primary text-white py-3 rounded-xl font-semibold hover:bg-opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
              @if (loading) {
                <span>Signing in...</span>
              } @else {
                <span>Sign In</span>
              }
            </button>
          </form>

          <div class="mt-6 text-center">
            <p class="text-gray-600">
              Don't have an account?
              <a routerLink="/signup" class="text-primary font-semibold hover:underline ml-1">Sign up</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  email = '';
  password = '';
  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private supabaseService: SupabaseService,
    private router: Router
  ) {}

  async handleLogin() {
    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const { data, error } = await this.supabaseService.signIn(this.email, this.password);

    this.loading = false;

    if (error) {
      this.errorMessage = error.message;
    } else if (data.user) {
      this.successMessage = 'Login successful! Redirecting...';

      const hasUploaded = await this.supabaseService.checkIfUserHasUploadedReport(data.user.id);

      setTimeout(() => {
        if (hasUploaded) {
          this.router.navigate(['/dashboard']);
        } else {
          this.router.navigate(['/']);
        }
      }, 1000);
    }
  }
}
