import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { SupabaseService } from '../../services/supabase.service';
import { User } from '@supabase/supabase-js';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <header class="bg-white shadow-md sticky top-0 z-50">
      <nav class="container mx-auto px-4 py-4 flex items-center justify-between">
        <a routerLink="/" class="flex items-center space-x-2">
          <div class="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <span class="text-white text-xl font-bold">GH</span>
          </div>
          <span class="text-2xl font-bold text-secondary">Golden Hour</span>
        </a>

        <div class="hidden md:flex items-center space-x-6">
          <a routerLink="/" class="text-secondary hover:text-primary transition-colors">Home</a>
          <a href="#about" class="text-secondary hover:text-primary transition-colors">About</a>
          <a href="#symptoms" class="text-secondary hover:text-primary transition-colors">Symptoms</a>
          <a href="#prevention" class="text-secondary hover:text-primary transition-colors">Prevention</a>

          @if (currentUser) {
            <a routerLink="/dashboard" class="text-secondary hover:text-primary transition-colors">Dashboard</a>
            <button
              (click)="handleSignOut()"
              class="bg-secondary text-white px-6 py-2 rounded-full hover:bg-opacity-90 transition-all">
              Sign Out
            </button>
          } @else {
            <a routerLink="/login" class="text-secondary hover:text-primary transition-colors">Login</a>
            <a routerLink="/signup"
               class="bg-primary text-white px-6 py-2 rounded-full hover:bg-opacity-90 transition-all">
              Sign Up
            </a>
          }
        </div>

        <button
          (click)="toggleMobileMenu()"
          class="md:hidden text-secondary">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </nav>

      @if (showMobileMenu) {
        <div class="md:hidden bg-white border-t border-gray-200 py-4 px-4">
          <div class="flex flex-col space-y-3">
            <a routerLink="/" (click)="closeMobileMenu()" class="text-secondary hover:text-primary transition-colors">Home</a>
            <a href="#about" (click)="closeMobileMenu()" class="text-secondary hover:text-primary transition-colors">About</a>
            <a href="#symptoms" (click)="closeMobileMenu()" class="text-secondary hover:text-primary transition-colors">Symptoms</a>
            <a href="#prevention" (click)="closeMobileMenu()" class="text-secondary hover:text-primary transition-colors">Prevention</a>

            @if (currentUser) {
              <a routerLink="/dashboard" (click)="closeMobileMenu()" class="text-secondary hover:text-primary transition-colors">Dashboard</a>
              <button
                (click)="handleSignOut()"
                class="bg-secondary text-white px-6 py-2 rounded-full hover:bg-opacity-90 transition-all text-left">
                Sign Out
              </button>
            } @else {
              <a routerLink="/login" (click)="closeMobileMenu()" class="text-secondary hover:text-primary transition-colors">Login</a>
              <a routerLink="/signup" (click)="closeMobileMenu()"
                 class="bg-primary text-white px-6 py-2 rounded-full hover:bg-opacity-90 transition-all text-center">
                Sign Up
              </a>
            }
          </div>
        </div>
      }
    </header>
  `
})
export class HeaderComponent implements OnInit {
  currentUser: User | null = null;
  showMobileMenu = false;

  constructor(
    private supabaseService: SupabaseService,
    private router: Router
  ) {}

  ngOnInit() {
    this.supabaseService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  toggleMobileMenu() {
    this.showMobileMenu = !this.showMobileMenu;
  }

  closeMobileMenu() {
    this.showMobileMenu = false;
  }

  async handleSignOut() {
    await this.supabaseService.signOut();
    this.closeMobileMenu();
    this.router.navigate(['/']);
  }
}
