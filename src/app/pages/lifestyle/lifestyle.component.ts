import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SupabaseService } from '../../services/supabase.service';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from '../../components/footer/footer.component';

@Component({
  selector: 'app-lifestyle',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent, FooterComponent],
  template: `
    <app-header></app-header>

    <div class="min-h-screen bg-gray-50 py-8">
      <div class="container mx-auto px-4">
        <div class="mb-8">
          <h1 class="text-4xl font-bold text-secondary mb-2">Lifestyle Tracking</h1>
          <p class="text-gray-600">Track your daily habits and maintain a healthy lifestyle</p>
        </div>

        @if (successMessage) {
          <div class="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl mb-6">
            {{ successMessage }}
          </div>
        }

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div class="bg-gradient-to-br from-green-500 to-green-600 text-white p-8 rounded-2xl shadow-lg">
            <h3 class="text-lg mb-2 opacity-90">Daily Streak</h3>
            <div class="text-5xl font-bold mb-2">{{ streak }}</div>
            <p class="text-sm opacity-90">consecutive days</p>
          </div>

          <div class="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-8 rounded-2xl shadow-lg">
            <h3 class="text-lg mb-2 opacity-90">This Week</h3>
            <div class="text-5xl font-bold mb-2">{{ weeklyLogs }}</div>
            <p class="text-sm opacity-90">days tracked</p>
          </div>

          <div class="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-8 rounded-2xl shadow-lg">
            <h3 class="text-lg mb-2 opacity-90">Avg Sleep</h3>
            <div class="text-5xl font-bold mb-2">{{ avgSleep }}</div>
            <p class="text-sm opacity-90">hours per night</p>
          </div>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-lg mb-8">
          <h2 class="text-2xl font-bold text-secondary mb-6">Today's Log</h2>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-semibold text-secondary mb-2">Exercise (minutes)</label>
              <input
                type="number"
                [(ngModel)]="todayLog.exercise_minutes"
                min="0"
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary">
            </div>

            <div>
              <label class="block text-sm font-semibold text-secondary mb-2">Sleep (hours)</label>
              <input
                type="number"
                [(ngModel)]="todayLog.sleep_hours"
                min="0"
                max="24"
                step="0.5"
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary">
            </div>

            <div>
              <label class="block text-sm font-semibold text-secondary mb-2">Water Intake (ml)</label>
              <input
                type="number"
                [(ngModel)]="todayLog.water_intake_ml"
                min="0"
                step="250"
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary">
              <div class="flex gap-2 mt-2">
                <button
                  (click)="todayLog.water_intake_ml = (todayLog.water_intake_ml || 0) + 250"
                  class="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full hover:bg-blue-200 transition-all">
                  +250ml
                </button>
                <button
                  (click)="todayLog.water_intake_ml = (todayLog.water_intake_ml || 0) + 500"
                  class="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full hover:bg-blue-200 transition-all">
                  +500ml
                </button>
              </div>
            </div>

            <div>
              <label class="block text-sm font-semibold text-secondary mb-2">Stress Level (1-10)</label>
              <input
                type="range"
                [(ngModel)]="todayLog.stress_level"
                min="1"
                max="10"
                class="w-full">
              <div class="flex justify-between text-xs text-gray-500 mt-1">
                <span>Low</span>
                <span class="font-bold text-secondary">{{ todayLog.stress_level }}</span>
                <span>High</span>
              </div>
            </div>

            <div class="md:col-span-2">
              <label class="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  [(ngModel)]="todayLog.medication_taken"
                  class="w-5 h-5 text-primary rounded focus:ring-2 focus:ring-primary">
                <span class="text-sm font-semibold text-secondary">Medication taken today</span>
              </label>
            </div>

            <div class="md:col-span-2">
              <label class="block text-sm font-semibold text-secondary mb-2">Notes</label>
              <textarea
                [(ngModel)]="todayLog.notes"
                rows="3"
                placeholder="How are you feeling today? Any symptoms or observations?"
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary resize-none"></textarea>
            </div>
          </div>

          <button
            (click)="saveLog()"
            [disabled]="saving"
            class="w-full mt-6 bg-primary text-white py-3 rounded-xl font-semibold hover:bg-opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
            @if (saving) {
              <span>Saving...</span>
            } @else {
              <span>Save Today's Log</span>
            }
          </button>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-lg">
          <h2 class="text-2xl font-bold text-secondary mb-6">Recent Activity</h2>

          @if (recentLogs.length === 0) {
            <div class="text-center py-8">
              <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
              </svg>
              <p class="text-gray-500">No logs yet. Start tracking your lifestyle today!</p>
            </div>
          } @else {
            <div class="space-y-4">
              @for (log of recentLogs; track log.id) {
                <div class="border border-gray-200 p-6 rounded-xl hover:shadow-md transition-all">
                  <div class="flex items-center justify-between mb-4">
                    <h3 class="font-bold text-secondary">{{ formatDate(log.tracking_date) }}</h3>
                    @if (isToday(log.tracking_date)) {
                      <span class="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">Today</span>
                    }
                  </div>

                  <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div class="bg-blue-50 p-3 rounded-xl">
                      <p class="text-xs text-gray-600 mb-1">Exercise</p>
                      <p class="font-bold text-secondary">{{ log.exercise_minutes }} min</p>
                    </div>
                    <div class="bg-purple-50 p-3 rounded-xl">
                      <p class="text-xs text-gray-600 mb-1">Sleep</p>
                      <p class="font-bold text-secondary">{{ log.sleep_hours }} hrs</p>
                    </div>
                    <div class="bg-cyan-50 p-3 rounded-xl">
                      <p class="text-xs text-gray-600 mb-1">Water</p>
                      <p class="font-bold text-secondary">{{ log.water_intake_ml }} ml</p>
                    </div>
                    <div class="bg-orange-50 p-3 rounded-xl">
                      <p class="text-xs text-gray-600 mb-1">Stress</p>
                      <p class="font-bold text-secondary">{{ log.stress_level }}/10</p>
                    </div>
                  </div>

                  @if (log.medication_taken) {
                    <div class="flex items-center text-green-600 text-sm mb-2">
                      <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      Medication taken
                    </div>
                  }

                  @if (log.notes) {
                    <div class="mt-3 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                      <p class="font-semibold text-secondary mb-1">Notes:</p>
                      <p>{{ log.notes }}</p>
                    </div>
                  }
                </div>
              }
            </div>
          }
        </div>
      </div>
    </div>

    <app-footer></app-footer>
  `
})
export class LifestyleComponent implements OnInit {
  todayLog: any = {
    exercise_minutes: 0,
    sleep_hours: 8,
    water_intake_ml: 0,
    medication_taken: false,
    stress_level: 5,
    notes: ''
  };

  recentLogs: any[] = [];
  saving = false;
  successMessage = '';
  streak = 0;
  weeklyLogs = 0;
  avgSleep = 0;

  constructor(private supabaseService: SupabaseService) {}

  async ngOnInit() {
    const user = this.supabaseService.currentUser;
    if (user) {
      await this.loadRecentLogs(user.id);
    }
  }

  async loadRecentLogs(userId: string) {
    const { data, error } = await this.supabaseService.getLifestyleTracking(userId, 7);
    if (data) {
      this.recentLogs = data;
      this.calculateStats();

      const today = new Date().toISOString().split('T')[0];
      const todayLog = data.find((log: any) => log.tracking_date === today);
      if (todayLog) {
        this.todayLog = {
          exercise_minutes: todayLog.exercise_minutes,
          sleep_hours: todayLog.sleep_hours,
          water_intake_ml: todayLog.water_intake_ml,
          medication_taken: todayLog.medication_taken,
          stress_level: todayLog.stress_level,
          notes: todayLog.notes
        };
      }
    }
  }

  calculateStats() {
    this.weeklyLogs = this.recentLogs.length;

    let consecutiveDays = 0;
    const today = new Date();
    for (let i = 0; i < 30; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);
      const dateStr = checkDate.toISOString().split('T')[0];

      if (this.recentLogs.some((log: any) => log.tracking_date === dateStr)) {
        consecutiveDays++;
      } else {
        break;
      }
    }
    this.streak = consecutiveDays;

    if (this.recentLogs.length > 0) {
      const totalSleep = this.recentLogs.reduce((sum: number, log: any) => sum + (log.sleep_hours || 0), 0);
      this.avgSleep = parseFloat((totalSleep / this.recentLogs.length).toFixed(1));
    }
  }

  async saveLog() {
    const user = this.supabaseService.currentUser;
    if (!user) return;

    this.saving = true;
    this.successMessage = '';

    const today = new Date().toISOString().split('T')[0];

    const logData = {
      user_id: user.id,
      tracking_date: today,
      exercise_minutes: this.todayLog.exercise_minutes || 0,
      sleep_hours: this.todayLog.sleep_hours || 0,
      water_intake_ml: this.todayLog.water_intake_ml || 0,
      medication_taken: this.todayLog.medication_taken || false,
      stress_level: this.todayLog.stress_level || 5,
      notes: this.todayLog.notes || ''
    };

    const { error } = await this.supabaseService.upsertLifestyleTracking(logData);

    this.saving = false;

    if (!error) {
      this.successMessage = 'Log saved successfully!';
      await this.loadRecentLogs(user.id);
      setTimeout(() => {
        this.successMessage = '';
      }, 3000);
    }
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  }

  isToday(date: string): boolean {
    const today = new Date().toISOString().split('T')[0];
    return date === today;
  }
}
