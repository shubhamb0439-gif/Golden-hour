import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { PwaInstallService } from '../../services/pwa-install.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, HeaderComponent, FooterComponent],
  template: `
    <app-header></app-header>

    <section class="bg-gradient-to-br from-primary via-red-500 to-secondary text-white py-20">
      <div class="container mx-auto px-4 text-center">
        <h1 class="text-5xl md:text-7xl font-bold mb-6 animate-pulse">
          Every Second Counts
        </h1>
        <h2 class="text-3xl md:text-4xl font-semibold mb-8">
          Every Action Saves a Life
        </h2>
        <p class="text-xl md:text-2xl mb-12 max-w-3xl mx-auto">
          The Golden Hour is critical. Learn to recognize heart attack symptoms and take immediate action.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a routerLink="/upload-report"
             class="bg-white text-primary px-8 py-4 rounded-full text-lg font-semibold hover:bg-opacity-90 transition-all shadow-lg">
            Upload My Report
          </a>
          <a routerLink="/emergency"
             class="bg-secondary text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-opacity-90 transition-all shadow-lg border-2 border-white">
            Emergency Help
          </a>
        </div>

        <div class="mt-8">
          <button
            (click)="installApp()"
            [class.hidden]="isAppInstalled"
            class="bg-white text-primary px-8 py-4 rounded-full text-lg font-semibold hover:bg-opacity-90 transition-all shadow-lg inline-flex items-center space-x-2">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
            </svg>
            <span>Download Mobile App</span>
          </button>
        </div>
      </div>
    </section>

    <section id="about" class="py-16 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-4xl font-bold text-secondary mb-4">What is the Golden Hour?</h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            The first hour after a heart attack is the most critical. Quick action during this time can significantly reduce damage and save lives.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="bg-white p-8 rounded-2xl shadow-lg">
            <div class="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4 mx-auto">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-center mb-4">0-15 Minutes</h3>
            <p class="text-gray-600 text-center">
              Recognize symptoms immediately. Call emergency services (108). Chew aspirin if available.
            </p>
          </div>

          <div class="bg-white p-8 rounded-2xl shadow-lg">
            <div class="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4 mx-auto">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-center mb-4">15-30 Minutes</h3>
            <p class="text-gray-600 text-center">
              Emergency response en route. Stay calm. Keep patient comfortable and monitor breathing.
            </p>
          </div>

          <div class="bg-white p-8 rounded-2xl shadow-lg">
            <div class="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4 mx-auto">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-center mb-4">30-60 Minutes</h3>
            <p class="text-gray-600 text-center">
              Hospital admission. Medical intervention begins. Every minute counts for recovery.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section id="symptoms" class="py-16 bg-white">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-4xl font-bold text-secondary mb-4">Recognize the Symptoms</h2>
          <p class="text-xl text-gray-600">Early detection can save your life or someone else's</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          @for (symptom of symptoms; track symptom.title) {
            <div class="bg-gradient-to-br from-red-50 to-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all border-2 border-red-100">
              <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-4">
                <span class="text-white text-2xl">{{ symptom.icon }}</span>
              </div>
              <h3 class="text-xl font-bold text-secondary mb-2">{{ symptom.title }}</h3>
              <p class="text-gray-600">{{ symptom.description }}</p>
            </div>
          }
        </div>

        <div class="mt-12 bg-primary text-white p-8 rounded-2xl text-center">
          <h3 class="text-2xl font-bold mb-4">If You Experience These Symptoms</h3>
          <div class="flex flex-col sm:flex-row gap-4 justify-center mt-6">
            <a href="tel:108" class="bg-white text-primary px-8 py-4 rounded-full text-lg font-semibold hover:bg-opacity-90 transition-all">
              Call 108 Now
            </a>
            <a routerLink="/emergency" class="bg-secondary text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-opacity-90 transition-all">
              Emergency Actions
            </a>
          </div>
        </div>
      </div>
    </section>

    <section class="py-16 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-4xl font-bold text-secondary mb-4">Immediate Actions During Heart Attack</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          @for (action of immediateActions; track action.step) {
            <div class="bg-white p-6 rounded-2xl shadow-lg flex items-start space-x-4">
              <div class="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-xl">
                {{ action.step }}
              </div>
              <div>
                <h3 class="text-xl font-bold text-secondary mb-2">{{ action.title }}</h3>
                <p class="text-gray-600">{{ action.description }}</p>
              </div>
            </div>
          }
        </div>

        <div class="mt-12 bg-white p-8 rounded-2xl shadow-lg max-w-4xl mx-auto">
          <h3 class="text-2xl font-bold text-secondary mb-4 text-center">CPR Guidelines</h3>
          <div class="aspect-video bg-gray-200 rounded-xl flex items-center justify-center mb-4">
            <div class="text-center">
              <svg class="w-16 h-16 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <p class="text-gray-500">CPR Training Video</p>
            </div>
          </div>
          <p class="text-gray-600 text-center">
            If the person is unresponsive and not breathing, begin CPR immediately while waiting for emergency services.
          </p>
        </div>
      </div>
    </section>

    <section id="prevention" class="py-16 bg-white">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-4xl font-bold text-secondary mb-4">Heart Health Prevention Framework</h2>
          <p class="text-xl text-gray-600">ABCDE + FGHIJ for a Healthy Heart</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div class="space-y-4">
            @for (item of abcdeFramework; track item.letter) {
              <div class="bg-gradient-to-r from-primary to-red-500 text-white p-6 rounded-2xl shadow-lg">
                <div class="flex items-start space-x-4">
                  <div class="w-12 h-12 bg-white text-primary rounded-full flex items-center justify-center flex-shrink-0 font-bold text-2xl">
                    {{ item.letter }}
                  </div>
                  <div>
                    <h3 class="text-xl font-bold mb-2">{{ item.title }}</h3>
                    <p class="text-red-50">{{ item.description }}</p>
                  </div>
                </div>
              </div>
            }
          </div>

          <div class="space-y-4">
            @for (item of fghijFramework; track item.letter) {
              <div class="bg-gradient-to-r from-secondary to-blue-900 text-white p-6 rounded-2xl shadow-lg">
                <div class="flex items-start space-x-4">
                  <div class="w-12 h-12 bg-white text-secondary rounded-full flex items-center justify-center flex-shrink-0 font-bold text-2xl">
                    {{ item.letter }}
                  </div>
                  <div>
                    <h3 class="text-xl font-bold mb-2">{{ item.title }}</h3>
                    <p class="text-blue-50">{{ item.description }}</p>
                  </div>
                </div>
              </div>
            }
          </div>
        </div>

        <div class="mt-12 text-center">
          <a routerLink="/signup"
             class="bg-primary text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-opacity-90 transition-all shadow-lg inline-block">
            Start Tracking Your Health
          </a>
        </div>
      </div>
    </section>

    <app-footer></app-footer>
  `
})
export class HomeComponent implements OnInit {
  isAppInstalled = false;

  symptoms = [
    {
      icon: '💔',
      title: 'Chest Pain',
      description: 'Pressure, tightness, or squeezing sensation in the center of the chest'
    },
    {
      icon: '💧',
      title: 'Sweating',
      description: 'Cold sweats, clammy skin, or sudden excessive perspiration'
    },
    {
      icon: '💪',
      title: 'Arm Pain',
      description: 'Pain or discomfort radiating to the left arm, jaw, or back'
    },
    {
      icon: '🫁',
      title: 'Shortness of Breath',
      description: 'Difficulty breathing or feeling like you cannot catch your breath'
    },
    {
      icon: '🤢',
      title: 'Nausea',
      description: 'Feeling sick to your stomach, possibly with vomiting'
    },
    {
      icon: '😰',
      title: 'Anxiety',
      description: 'Feeling of impending doom or unusual anxiety'
    },
    {
      icon: '😵',
      title: 'Dizziness',
      description: 'Lightheadedness or feeling faint'
    },
    {
      icon: '😓',
      title: 'Fatigue',
      description: 'Unusual tiredness or weakness, especially in women'
    }
  ];

  immediateActions = [
    {
      step: 1,
      title: 'Call Emergency',
      description: 'Immediately call 108 or your local emergency number. Do not delay.'
    },
    {
      step: 2,
      title: 'Chew Aspirin',
      description: 'If available and not allergic, chew one regular aspirin (300mg).'
    },
    {
      step: 3,
      title: 'Stay Calm',
      description: 'Sit down, stay calm, and loosen any tight clothing.'
    },
    {
      step: 4,
      title: 'Monitor Breathing',
      description: 'If person stops breathing, begin CPR immediately.'
    }
  ];

  abcdeFramework = [
    { letter: 'A', title: 'Aspirin & Activity', description: 'Daily low-dose aspirin (if prescribed) and regular physical activity - 30 minutes daily' },
    { letter: 'B', title: 'Blood Pressure', description: 'Keep BP under 120/80. Monitor regularly and take prescribed medications' },
    { letter: 'C', title: 'Cholesterol', description: 'Maintain LDL below 100 mg/dL. Control through diet and medication if needed' },
    { letter: 'D', title: 'Diet & Diabetes', description: 'Heart-healthy diet rich in fruits, vegetables, whole grains. Control blood sugar' },
    { letter: 'E', title: 'Exercise', description: 'Regular aerobic exercise, strength training, and flexibility exercises' }
  ];

  fghijFramework = [
    { letter: 'F', title: 'Fat Reduction', description: 'Reduce saturated fats and trans fats. Maintain healthy body weight' },
    { letter: 'G', title: 'Glucose Control', description: 'Keep blood sugar levels in check. Regular monitoring for diabetics' },
    { letter: 'H', title: 'Healthy Habits', description: 'No smoking, limit alcohol, adequate sleep, stress management' },
    { letter: 'I', title: 'Inflammation Control', description: 'Reduce inflammation through anti-inflammatory foods and lifestyle' },
    { letter: 'J', title: 'Joy & Mental Health', description: 'Maintain positive mental health, social connections, and life satisfaction' }
  ];

  constructor(private pwaInstallService: PwaInstallService) {}

  ngOnInit() {
    this.pwaInstallService.isInstalled$.subscribe(installed => {
      this.isAppInstalled = installed;
    });
  }

  async installApp() {
    await this.pwaInstallService.promptInstall();
  }
}
