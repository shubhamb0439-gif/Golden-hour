import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { SupabaseService } from '../../../services/supabase.service';
import { HeaderComponent } from '../../../components/header/header.component';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, HeaderComponent],
  template: `
    <app-header></app-header>

    <div class="min-h-screen bg-gray-50 py-12 px-4">
      <div class="max-w-md mx-auto">
        <div class="bg-white p-8 rounded-2xl shadow-lg">
          <div class="text-center mb-8">
            <h1 class="text-3xl font-bold text-secondary mb-2">Create Account</h1>
            <p class="text-gray-600">Start tracking your heart health today</p>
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

          <form (ngSubmit)="handleSignup()" class="space-y-6">
            <div>
              <label class="block text-sm font-semibold text-secondary mb-2">Full Name</label>
              <input
                type="text"
                [(ngModel)]="fullName"
                name="fullName"
                required
                placeholder="John Doe"
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary">
            </div>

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
                minlength="6"
                placeholder="••••••••"
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary">
              <p class="text-xs text-gray-500 mt-1">Minimum 6 characters</p>
            </div>

            <button
              type="submit"
              [disabled]="loading"
              class="w-full bg-primary text-white py-3 rounded-xl font-semibold hover:bg-opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
              @if (loading) {
                <span>Creating account...</span>
              } @else {
                <span>Sign Up</span>
              }
            </button>
          </form>

          <div class="mt-6 text-center">
            <p class="text-gray-600">
              Already have an account?
              <a routerLink="/login" class="text-primary font-semibold hover:underline ml-1">Sign in</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class SignupComponent {
  fullName = '';
  email = '';
  password = '';
  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private supabaseService: SupabaseService,
    private router: Router
  ) {}

  async handleSignup() {
    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const { data, error } = await this.supabaseService.signUp(this.email, this.password, this.fullName);

    this.loading = false;

    if (error) {
      this.errorMessage = error.message;
    } else if (data.user) {
      this.successMessage = 'Account created successfully! Redirecting to dashboard...';
      setTimeout(() => {
        this.router.navigate(['/dashboard']);
      }, 1000);
    }
  }
}
