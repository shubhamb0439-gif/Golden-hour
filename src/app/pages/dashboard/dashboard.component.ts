import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SupabaseService } from '../../services/supabase.service';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from '../../components/footer/footer.component';

interface Report {
  id: string;
  file_name: string;
  upload_date: string;
  analysis_status: string;
  health_score: number | null;
  risk_level: string | null;
  ai_summary: string | null;
}

interface Vital {
  id: string;
  recorded_date: string;
  blood_pressure_systolic: number | null;
  blood_pressure_diastolic: number | null;
  blood_sugar: number | null;
  cholesterol_total: number | null;
  heart_rate: number | null;
}

interface Recommendation {
  id: string;
  category: string;
  title: string;
  description: string;
  priority: string;
  is_read: boolean;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, HeaderComponent, FooterComponent],
  template: `
    <app-header></app-header>

    <div class="min-h-screen bg-gray-50 py-8">
      <div class="container mx-auto px-4">
        <div class="mb-8">
          <h1 class="text-4xl font-bold text-secondary mb-2">Health Dashboard</h1>
          <p class="text-gray-600">Welcome back, {{ userName }}!</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div class="bg-gradient-to-br from-primary to-red-500 text-white p-6 rounded-2xl shadow-lg">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm opacity-90">Health Score</span>
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
              </svg>
            </div>
            <div class="text-4xl font-bold">{{ healthScore }}</div>
            <div class="text-sm mt-2 opacity-90">out of 100</div>
          </div>

          <div class="bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-200">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm text-gray-600">Blood Pressure</span>
              <span class="text-xs px-2 py-1 rounded-full" [class]="getBPStatusClass()">{{ getBPStatus() }}</span>
            </div>
            <div class="text-2xl font-bold text-secondary">
              {{ latestVitals?.blood_pressure_systolic || '--' }}/{{ latestVitals?.blood_pressure_diastolic || '--' }}
            </div>
            <div class="text-sm text-gray-500 mt-1">mmHg</div>
          </div>

          <div class="bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-200">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm text-gray-600">Blood Sugar</span>
              <span class="text-xs px-2 py-1 rounded-full" [class]="getSugarStatusClass()">{{ getSugarStatus() }}</span>
            </div>
            <div class="text-2xl font-bold text-secondary">
              {{ latestVitals?.blood_sugar || '--' }}
            </div>
            <div class="text-sm text-gray-500 mt-1">mg/dL</div>
          </div>

          <div class="bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-200">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm text-gray-600">Cholesterol</span>
              <span class="text-xs px-2 py-1 rounded-full" [class]="getCholesterolStatusClass()">{{ getCholesterolStatus() }}</span>
            </div>
            <div class="text-2xl font-bold text-secondary">
              {{ latestVitals?.cholesterol_total || '--' }}
            </div>
            <div class="text-sm text-gray-500 mt-1">mg/dL</div>
          </div>
        </div>

        @if (latestReport?.ai_summary) {
          <div class="bg-blue-50 border-2 border-blue-200 p-6 rounded-2xl mb-8">
            <h2 class="text-xl font-bold text-secondary mb-3 flex items-center">
              <svg class="w-6 h-6 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
              </svg>
              AI Health Insights
            </h2>
            <p class="text-gray-700 leading-relaxed">{{ latestReport?.ai_summary }}</p>
          </div>
        }

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div class="bg-white p-6 rounded-2xl shadow-lg">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-2xl font-bold text-secondary">Recent Reports</h2>
              <a routerLink="/upload-report" class="text-primary hover:underline text-sm font-semibold">+ Upload New</a>
            </div>

            @if (reports.length === 0) {
              <div class="text-center py-8">
                <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
                <p class="text-gray-500 mb-4">No reports uploaded yet</p>
                <a routerLink="/upload-report" class="bg-primary text-white px-6 py-2 rounded-full hover:bg-opacity-90 transition-all inline-block">
                  Upload Your First Report
                </a>
              </div>
            } @else {
              <div class="space-y-3">
                @for (report of reports.slice(0, 3); track report.id) {
                  <div class="border border-gray-200 p-4 rounded-xl hover:shadow-md transition-all">
                    <div class="flex items-center justify-between">
                      <div class="flex-1">
                        <h3 class="font-semibold text-secondary">{{ report.file_name }}</h3>
                        <p class="text-sm text-gray-500">{{ formatDate(report.upload_date) }}</p>
                      </div>
                      <span class="px-3 py-1 rounded-full text-xs font-semibold" [class]="getStatusClass(report.analysis_status)">
                        {{ report.analysis_status }}
                      </span>
                    </div>
                    @if (report.health_score) {
                      <div class="mt-2 flex items-center">
                        <span class="text-sm text-gray-600">Score:</span>
                        <span class="ml-2 font-bold text-primary">{{ report.health_score }}/100</span>
                      </div>
                    }
                  </div>
                }
              </div>
            }
          </div>

          <div class="bg-white p-6 rounded-2xl shadow-lg">
            <h2 class="text-2xl font-bold text-secondary mb-4">Recommendations</h2>

            @if (recommendations.length === 0) {
              <div class="text-center py-8">
                <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                </svg>
                <p class="text-gray-500">Upload a report to get personalized recommendations</p>
              </div>
            } @else {
              <div class="space-y-3">
                @for (rec of recommendations.slice(0, 4); track rec.id) {
                  <div class="border-l-4 p-4 rounded-r-xl" [class]="getRecommendationBorderClass(rec.category)">
                    <div class="flex items-start justify-between">
                      <div class="flex-1">
                        <div class="flex items-center mb-1">
                          <span class="text-xs px-2 py-1 rounded-full mr-2" [class]="getCategoryClass(rec.category)">
                            {{ rec.category }}
                          </span>
                          <span class="text-xs px-2 py-1 rounded-full" [class]="getPriorityClass(rec.priority)">
                            {{ rec.priority }}
                          </span>
                        </div>
                        <h3 class="font-semibold text-secondary text-sm">{{ rec.title }}</h3>
                        <p class="text-xs text-gray-600 mt-1">{{ rec.description }}</p>
                      </div>
                    </div>
                  </div>
                }
              </div>
            }
          </div>
        </div>

        <div class="bg-white p-6 rounded-2xl shadow-lg mb-8">
          <h2 class="text-2xl font-bold text-secondary mb-4">Vitals Trend</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="border border-gray-200 p-4 rounded-xl">
              <h3 class="font-semibold text-gray-700 mb-3">Blood Pressure History</h3>
              <div class="space-y-2">
                @for (vital of vitals.slice(0, 5); track vital.id) {
                  <div class="flex items-center justify-between text-sm">
                    <span class="text-gray-600">{{ formatDate(vital.recorded_date) }}</span>
                    <span class="font-semibold">{{ vital.blood_pressure_systolic }}/{{ vital.blood_pressure_diastolic }}</span>
                  </div>
                }
                @if (vitals.length === 0) {
                  <p class="text-gray-400 text-sm text-center py-4">No data available</p>
                }
              </div>
            </div>

            <div class="border border-gray-200 p-4 rounded-xl">
              <h3 class="font-semibold text-gray-700 mb-3">Blood Sugar History</h3>
              <div class="space-y-2">
                @for (vital of vitals.slice(0, 5); track vital.id) {
                  <div class="flex items-center justify-between text-sm">
                    <span class="text-gray-600">{{ formatDate(vital.recorded_date) }}</span>
                    <span class="font-semibold">{{ vital.blood_sugar || '--' }} mg/dL</span>
                  </div>
                }
                @if (vitals.length === 0) {
                  <p class="text-gray-400 text-sm text-center py-4">No data available</p>
                }
              </div>
            </div>

            <div class="border border-gray-200 p-4 rounded-xl">
              <h3 class="font-semibold text-gray-700 mb-3">Cholesterol History</h3>
              <div class="space-y-2">
                @for (vital of vitals.slice(0, 5); track vital.id) {
                  <div class="flex items-center justify-between text-sm">
                    <span class="text-gray-600">{{ formatDate(vital.recorded_date) }}</span>
                    <span class="font-semibold">{{ vital.cholesterol_total || '--' }} mg/dL</span>
                  </div>
                }
                @if (vitals.length === 0) {
                  <p class="text-gray-400 text-sm text-center py-4">No data available</p>
                }
              </div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <a routerLink="/upload-report"
             class="bg-gradient-to-br from-primary to-red-500 text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all text-center">
            <svg class="w-12 h-12 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
            </svg>
            <h3 class="text-xl font-bold mb-2">Upload Report</h3>
            <p class="text-sm opacity-90">Get AI analysis of your health data</p>
          </a>

          <a routerLink="/lifestyle"
             class="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all text-center">
            <svg class="w-12 h-12 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
            </svg>
            <h3 class="text-xl font-bold mb-2">Lifestyle Tracking</h3>
            <p class="text-sm opacity-90">Track daily habits and progress</p>
          </a>

          <a routerLink="/emergency"
             class="bg-gradient-to-br from-secondary to-blue-900 text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all text-center">
            <svg class="w-12 h-12 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
            </svg>
            <h3 class="text-xl font-bold mb-2">Emergency</h3>
            <p class="text-sm opacity-90">Quick access to emergency services</p>
          </a>
        </div>
      </div>
    </div>

    <app-footer></app-footer>
  `
})
export class DashboardComponent implements OnInit {
  userName = '';
  healthScore = 75;
  reports: Report[] = [];
  vitals: Vital[] = [];
  recommendations: Recommendation[] = [];
  latestVitals: Vital | null = null;
  latestReport: Report | null = null;

  constructor(private supabaseService: SupabaseService) {}

  async ngOnInit() {
    const user = this.supabaseService.currentUser;
    if (user) {
      const { data: profile } = await this.supabaseService.getProfile(user.id);
      this.userName = profile?.full_name || 'User';

      await this.loadReports(user.id);
      await this.loadVitals(user.id);
      await this.loadRecommendations(user.id);
    }
  }

  async loadReports(userId: string) {
    const { data, error } = await this.supabaseService.getReports(userId);
    if (data) {
      this.reports = data;
      if (data.length > 0) {
        this.latestReport = data[0];
        if (this.latestReport?.health_score) {
          this.healthScore = this.latestReport.health_score;
        }
      }
    }
  }

  async loadVitals(userId: string) {
    const { data, error } = await this.supabaseService.getVitals(userId);
    if (data) {
      this.vitals = data;
      if (data.length > 0) {
        this.latestVitals = data[0];
      }
    }
  }

  async loadRecommendations(userId: string) {
    const { data, error } = await this.supabaseService.getRecommendations(userId);
    if (data) {
      this.recommendations = data;
    }
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  getStatusClass(status: string): string {
    const classes: any = {
      'pending': 'bg-yellow-100 text-yellow-700',
      'processing': 'bg-blue-100 text-blue-700',
      'completed': 'bg-green-100 text-green-700',
      'failed': 'bg-red-100 text-red-700'
    };
    return classes[status] || 'bg-gray-100 text-gray-700';
  }

  getCategoryClass(category: string): string {
    const classes: any = {
      'diet': 'bg-green-100 text-green-700',
      'exercise': 'bg-blue-100 text-blue-700',
      'medication': 'bg-purple-100 text-purple-700',
      'lifestyle': 'bg-orange-100 text-orange-700'
    };
    return classes[category] || 'bg-gray-100 text-gray-700';
  }

  getPriorityClass(priority: string): string {
    const classes: any = {
      'high': 'bg-red-100 text-red-700',
      'medium': 'bg-yellow-100 text-yellow-700',
      'low': 'bg-green-100 text-green-700'
    };
    return classes[priority] || 'bg-gray-100 text-gray-700';
  }

  getRecommendationBorderClass(category: string): string {
    const classes: any = {
      'diet': 'border-green-500 bg-green-50',
      'exercise': 'border-blue-500 bg-blue-50',
      'medication': 'border-purple-500 bg-purple-50',
      'lifestyle': 'border-orange-500 bg-orange-50'
    };
    return classes[category] || 'border-gray-300 bg-gray-50';
  }

  getBPStatus(): string {
    if (!this.latestVitals?.blood_pressure_systolic) return 'N/A';
    const sys = this.latestVitals.blood_pressure_systolic;
    if (sys < 120) return 'Normal';
    if (sys < 140) return 'Elevated';
    return 'High';
  }

  getBPStatusClass(): string {
    if (!this.latestVitals?.blood_pressure_systolic) return 'bg-gray-100 text-gray-600';
    const sys = this.latestVitals.blood_pressure_systolic;
    if (sys < 120) return 'bg-green-100 text-green-700';
    if (sys < 140) return 'bg-yellow-100 text-yellow-700';
    return 'bg-red-100 text-red-700';
  }

  getSugarStatus(): string {
    if (!this.latestVitals?.blood_sugar) return 'N/A';
    const sugar = this.latestVitals.blood_sugar;
    if (sugar < 100) return 'Normal';
    if (sugar < 126) return 'Pre-diabetic';
    return 'High';
  }

  getSugarStatusClass(): string {
    if (!this.latestVitals?.blood_sugar) return 'bg-gray-100 text-gray-600';
    const sugar = this.latestVitals.blood_sugar;
    if (sugar < 100) return 'bg-green-100 text-green-700';
    if (sugar < 126) return 'bg-yellow-100 text-yellow-700';
    return 'bg-red-100 text-red-700';
  }

  getCholesterolStatus(): string {
    if (!this.latestVitals?.cholesterol_total) return 'N/A';
    const chol = this.latestVitals.cholesterol_total;
    if (chol < 200) return 'Normal';
    if (chol < 240) return 'Borderline';
    return 'High';
  }

  getCholesterolStatusClass(): string {
    if (!this.latestVitals?.cholesterol_total) return 'bg-gray-100 text-gray-600';
    const chol = this.latestVitals.cholesterol_total;
    if (chol < 200) return 'bg-green-100 text-green-700';
    if (chol < 240) return 'bg-yellow-100 text-yellow-700';
    return 'bg-red-100 text-red-700';
  }
}
