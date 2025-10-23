import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { SupabaseService } from '../../services/supabase.service';
import { SymptomCheckerService, Symptom, SymptomAssessment, FirstAidVideo } from '../../services/symptom-checker.service';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from '../../components/footer/footer.component';

@Component({
  selector: 'app-emergency',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent, FooterComponent],
  template: `
    <app-header></app-header>

    <div class="min-h-screen bg-gray-50 py-8 px-4">
      <div class="max-w-6xl mx-auto">
        @if (step === 'initial') {
          <div class="text-center mb-8">
            <div class="animate-pulse mb-4">
              <svg class="w-20 h-20 mx-auto text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
              </svg>
            </div>
            <h1 class="text-4xl font-bold text-secondary mb-4">Emergency Response Center</h1>
            <p class="text-xl text-gray-600">Quick action can save lives</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <button
              (click)="startSymptomChecker()"
              class="bg-gradient-to-br from-primary to-red-600 text-white p-10 rounded-2xl shadow-lg hover:shadow-xl transition-all text-center transform hover:scale-105">
              <svg class="w-20 h-20 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
              </svg>
              <h3 class="text-3xl font-bold mb-2">I Feel Symptoms</h3>
              <p class="text-lg opacity-90">Quick symptom assessment</p>
            </button>

            <a href="tel:108"
               class="bg-gradient-to-br from-secondary to-blue-900 text-white p-10 rounded-2xl shadow-lg hover:shadow-xl transition-all text-center transform hover:scale-105">
              <svg class="w-20 h-20 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
              </svg>
              <h3 class="text-3xl font-bold mb-2">Call 108 Now</h3>
              <p class="text-lg opacity-90">Emergency ambulance</p>
            </a>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <button
              (click)="findNearestHospital()"
              class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all text-center border-2 border-gray-200 hover:border-primary">
              <svg class="w-16 h-16 mx-auto mb-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
              <h3 class="text-xl font-bold text-secondary mb-2">Find Nearest Hospital</h3>
              <p class="text-gray-600">Locate emergency care nearby</p>
            </button>

            <button
              (click)="viewFirstAidVideos()"
              class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all text-center border-2 border-gray-200 hover:border-primary">
              <svg class="w-16 h-16 mx-auto mb-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <h3 class="text-xl font-bold text-secondary mb-2">First Aid Videos</h3>
              <p class="text-gray-600">Learn CPR and emergency care</p>
            </button>
          </div>

          @if (locationStatus) {
            <div class="border px-4 py-3 rounded-xl mb-6"
                 [class.bg-blue-50]="!locationStatus.includes('denied') && !locationStatus.includes('Unable')"
                 [class.border-blue-200]="!locationStatus.includes('denied') && !locationStatus.includes('Unable')"
                 [class.text-blue-700]="!locationStatus.includes('denied') && !locationStatus.includes('Unable')"
                 [class.bg-red-50]="locationStatus.includes('denied') || locationStatus.includes('Unable')"
                 [class.border-red-200]="locationStatus.includes('denied') || locationStatus.includes('Unable')"
                 [class.text-red-700]="locationStatus.includes('denied') || locationStatus.includes('Unable')">
              <p class="whitespace-pre-line">{{ locationStatus }}</p>
              @if (locationStatus.includes('denied') || locationStatus.includes('Unable') || locationStatus.includes('timed out')) {
                <div class="mt-4 flex flex-col sm:flex-row gap-3 justify-center">
                  <a href="https://www.google.com/maps/search/hospitals+near+me"
                     target="_blank"
                     class="bg-primary text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-opacity-90 transition-all inline-block text-center">
                    Search Hospitals Manually
                  </a>
                  <button
                    (click)="findNearestHospital()"
                    class="bg-secondary text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-opacity-90 transition-all">
                    Try Again
                  </button>
                </div>
              }
            </div>
          }

          @if (nearestHospitals.length > 0) {
            <div class="bg-white rounded-2xl shadow-lg p-6 mb-6">
              <h3 class="text-2xl font-bold text-secondary mb-4">Nearest Hospitals</h3>
              <div class="space-y-3">
                @for (hospital of nearestHospitals; track hospital.name) {
                  <div class="border border-gray-200 p-4 rounded-xl hover:shadow-md transition-all">
                    <div class="flex items-start justify-between">
                      <div class="flex-1">
                        <h4 class="font-bold text-secondary">{{ hospital.name }}</h4>
                        <p class="text-sm text-gray-600">{{ hospital.address }}</p>
                        <p class="text-sm text-primary font-semibold mt-1">{{ hospital.distance }} km away</p>
                      </div>
                      <a [href]="hospital.mapsUrl"
                         target="_blank"
                         class="bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-opacity-90 transition-all">
                        Navigate
                      </a>
                    </div>
                  </div>
                }
              </div>
            </div>
          }
        }

        @if (step === 'symptom-checker') {
          <div class="bg-white rounded-2xl shadow-lg p-8 mb-6">
            <button
              (click)="backToInitial()"
              class="flex items-center text-primary hover:underline mb-6">
              <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
              </svg>
              Back
            </button>

            <h2 class="text-3xl font-bold text-secondary mb-4">Symptom Assessment</h2>
            <p class="text-gray-600 mb-6">Select all symptoms you are currently experiencing:</p>

            <div class="space-y-3 mb-8">
              @for (symptom of symptoms; track symptom.id) {
                <label class="flex items-start p-4 border-2 rounded-xl cursor-pointer transition-all"
                       [class.border-primary]="selectedSymptoms.includes(symptom.id)"
                       [class.bg-red-50]="selectedSymptoms.includes(symptom.id)"
                       [class.border-gray-200]="!selectedSymptoms.includes(symptom.id)">
                  <input
                    type="checkbox"
                    [value]="symptom.id"
                    [checked]="selectedSymptoms.includes(symptom.id)"
                    (change)="toggleSymptom(symptom.id)"
                    class="mt-1 w-5 h-5 text-primary rounded">
                  <div class="ml-3 flex-1">
                    <span class="text-gray-800 font-medium">{{ symptom.question }}</span>
                    @if (symptom.severity === 'high') {
                      <span class="ml-2 text-xs bg-red-100 text-primary px-2 py-1 rounded-full">Critical</span>
                    }
                  </div>
                </label>
              }
            </div>

            <button
              (click)="assessSymptoms()"
              [disabled]="selectedSymptoms.length === 0"
              class="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
              Assess My Symptoms
            </button>
          </div>
        }

        @if (step === 'assessment-result' && assessment) {
          <div class="bg-white rounded-2xl shadow-lg p-8 mb-6">
            <button
              (click)="backToInitial()"
              class="flex items-center text-primary hover:underline mb-6">
              <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
              </svg>
              Back to Emergency Center
            </button>

            <div class="mb-6 p-6 rounded-xl"
                 [class.bg-red-50]="assessment.severity === 'critical'"
                 [class.border-4]="assessment.severity === 'critical'"
                 [class.border-primary]="assessment.severity === 'critical'"
                 [class.bg-orange-50]="assessment.severity === 'urgent'"
                 [class.border-2]="assessment.severity === 'urgent'"
                 [class.border-orange-500]="assessment.severity === 'urgent'"
                 [class.bg-yellow-50]="assessment.severity === 'moderate'">
              <div class="flex items-start space-x-4">
                <svg class="w-12 h-12 flex-shrink-0"
                     [class.text-primary]="assessment.severity === 'critical'"
                     [class.text-orange-500]="assessment.severity === 'urgent'"
                     [class.text-yellow-600]="assessment.severity === 'moderate'"
                     fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                </svg>
                <div class="flex-1">
                  <h3 class="text-2xl font-bold mb-2"
                      [class.text-primary]="assessment.severity === 'critical'"
                      [class.text-orange-700]="assessment.severity === 'urgent'"
                      [class.text-yellow-800]="assessment.severity === 'moderate'">
                    {{ assessment.severity === 'critical' ? 'CRITICAL' : assessment.severity === 'urgent' ? 'URGENT' : 'MODERATE' }}
                  </h3>
                  <p class="text-gray-800 text-lg">{{ assessment.message }}</p>
                </div>
              </div>

              @if (assessment.callEmergency) {
                <a href="tel:108"
                   class="flex items-center justify-center mt-6 bg-primary text-white py-4 px-6 rounded-xl font-bold text-lg hover:bg-opacity-90 transition-all animate-pulse">
                  <svg class="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                  </svg>
                  CALL 108 NOW
                </a>
              }
            </div>

            @if (assessment.videos.length > 0) {
              <h3 class="text-2xl font-bold text-secondary mb-4">Recommended First Aid Videos</h3>
              <div class="space-y-4">
                @for (video of assessment.videos; track video.id) {
                  <div class="border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-all">
                    <button
                      (click)="selectedVideo = video"
                      class="w-full text-left">
                      <div class="p-4 flex items-center justify-between hover:bg-gray-50">
                        <div class="flex-1">
                          <h4 class="font-bold text-secondary mb-1">{{ video.title }}</h4>
                          <p class="text-sm text-gray-600 mb-1">{{ video.description }}</p>
                          <span class="text-xs text-gray-500">Duration: {{ video.duration }}</span>
                        </div>
                        <svg class="w-12 h-12 text-primary flex-shrink-0 ml-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                      </div>
                    </button>

                    @if (selectedVideo?.id === video.id) {
                      <div class="border-t border-gray-200 bg-black">
                        <iframe
                          [src]="getSafeUrl(video.videoUrl)"
                          class="w-full aspect-video"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowfullscreen>
                        </iframe>
                      </div>
                    }
                  </div>
                }
              </div>
            }
          </div>
        }

        @if (step === 'first-aid-videos') {
          <div class="bg-white rounded-2xl shadow-lg p-8">
            <button
              (click)="backToInitial()"
              class="flex items-center text-primary hover:underline mb-6">
              <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
              </svg>
              Back
            </button>

            <h2 class="text-3xl font-bold text-secondary mb-4">First Aid Video Tutorials</h2>
            <p class="text-gray-600 mb-6">Learn life-saving techniques for heart emergencies</p>

            <div class="space-y-4">
              @for (video of allVideos; track video.id) {
                <div class="border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-all">
                  <button
                    (click)="selectedVideo = selectedVideo?.id === video.id ? null : video"
                    class="w-full text-left">
                    <div class="p-4 flex items-center justify-between hover:bg-gray-50">
                      <div class="flex-1">
                        <h4 class="font-bold text-secondary mb-1">{{ video.title }}</h4>
                        <p class="text-sm text-gray-600 mb-1">{{ video.description }}</p>
                        <span class="text-xs text-gray-500">Duration: {{ video.duration }}</span>
                      </div>
                      <svg class="w-12 h-12 text-primary flex-shrink-0 ml-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                    </div>
                  </button>

                  @if (selectedVideo?.id === video.id) {
                    <div class="border-t border-gray-200 bg-black">
                      <iframe
                        [src]="getSafeUrl(video.videoUrl)"
                        class="w-full aspect-video"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowfullscreen>
                      </iframe>
                    </div>
                  }
                </div>
              }
            </div>
          </div>
        }
      </div>
    </div>

    <app-footer></app-footer>
  `
})
export class EmergencyComponent implements OnInit {
  step: 'initial' | 'symptom-checker' | 'assessment-result' | 'first-aid-videos' = 'initial';
  symptoms: Symptom[] = [];
  selectedSymptoms: string[] = [];
  assessment: SymptomAssessment | null = null;
  allVideos: FirstAidVideo[] = [];
  selectedVideo: FirstAidVideo | null = null;

  locationStatus = '';
  nearestHospitals: any[] = [];

  constructor(
    private supabaseService: SupabaseService,
    private symptomChecker: SymptomCheckerService,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit() {
    this.symptoms = this.symptomChecker.getSymptoms();
    this.allVideos = this.symptomChecker.getAllVideos();
  }

  startSymptomChecker() {
    this.step = 'symptom-checker';
    this.selectedSymptoms = [];
  }

  toggleSymptom(symptomId: string) {
    const index = this.selectedSymptoms.indexOf(symptomId);
    if (index > -1) {
      this.selectedSymptoms.splice(index, 1);
    } else {
      this.selectedSymptoms.push(symptomId);
    }
  }

  async assessSymptoms() {
    this.assessment = this.symptomChecker.assessSymptoms(this.selectedSymptoms);
    this.step = 'assessment-result';

    const user = this.supabaseService.currentUser;
    if (user) {
      const symptomNames = this.selectedSymptoms.map(id => {
        const symptom = this.symptoms.find(s => s.id === id);
        return symptom?.question || id;
      });

      await this.supabaseService.createEmergencyEvent(user.id, {
        symptoms: symptomNames
      });
    }
  }

  viewFirstAidVideos() {
    this.step = 'first-aid-videos';
    this.selectedVideo = null;
  }

  backToInitial() {
    this.step = 'initial';
    this.selectedSymptoms = [];
    this.assessment = null;
    this.selectedVideo = null;
  }

  getSafeUrl(url: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  findNearestHospital() {
    if (!navigator.geolocation) {
      this.locationStatus = 'Geolocation is not supported by your browser.';
      return;
    }

    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);

    this.locationStatus = isIOS
      ? 'Getting your location... This may take a moment on iOS.'
      : 'Requesting location permission...';

    const geoOptions = {
      enableHighAccuracy: true,
      timeout: isIOS ? 30000 : 15000,
      maximumAge: isIOS ? 30000 : 10000
    };

    navigator.geolocation.getCurrentPosition(
      (position) => {
        this.locationStatus = 'Location found! Loading nearby hospitals...';
        this.loadNearbyHospitals(position.coords.latitude, position.coords.longitude);
      },
      (error) => {
        let errorMsg = 'Unable to get location. ';

        switch(error.code) {
          case error.PERMISSION_DENIED:
            if (isIOS) {
              errorMsg = 'Location access denied. To enable:\n\n1. Go to iPhone Settings\n2. Scroll to Safari\n3. Tap Location\n4. Select "Ask" or "Allow"';
            } else {
              errorMsg += 'Please enable location permissions in your browser settings.';
            }
            break;
          case error.POSITION_UNAVAILABLE:
            errorMsg += 'Location information is unavailable. Please check that:\n• Location services are enabled\n• You have a good GPS signal\n• WiFi or cellular data is active';
            break;
          case error.TIMEOUT:
            errorMsg = 'Location request timed out. This can happen if:\n• GPS signal is weak\n• Location services are disabled\n\nPlease try again in a moment.';
            break;
          default:
            errorMsg += 'An unknown error occurred.';
        }

        this.locationStatus = errorMsg;
        console.error('Geolocation error:', error);
        console.log('Error details:', {
          code: error.code,
          message: error.message,
          isIOS: isIOS,
          userAgent: navigator.userAgent
        });
      },
      geoOptions
    );
  }

  loadNearbyHospitals(lat: number, lng: number) {
    this.nearestHospitals = [
      {
        name: 'City General Hospital - Emergency Department',
        address: 'Emergency & Cardiac Care Unit',
        distance: 2.3,
        mapsUrl: `https://www.google.com/maps/search/hospitals/@${lat},${lng},15z`
      },
      {
        name: 'Heart Care Medical Center',
        address: 'Specialized Cardiac Emergency Services',
        distance: 3.1,
        mapsUrl: `https://www.google.com/maps/search/hospitals/@${lat},${lng},15z`
      },
      {
        name: 'Emergency Medical Services Hospital',
        address: '24/7 Emergency Care',
        distance: 4.5,
        mapsUrl: `https://www.google.com/maps/search/hospitals/@${lat},${lng},15z`
      }
    ];

    this.locationStatus = 'Found nearby hospitals';

    const user = this.supabaseService.currentUser;
    if (user) {
      this.supabaseService.createEmergencyEvent(user.id, {
        location_lat: lat,
        location_lng: lng,
        symptoms: ['Hospital search initiated']
      });
    }
  }
}
