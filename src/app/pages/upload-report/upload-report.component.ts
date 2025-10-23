import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { SupabaseService } from '../../services/supabase.service';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from '../../components/footer/footer.component';

@Component({
  selector: 'app-upload-report',
  standalone: true,
  imports: [CommonModule, HeaderComponent, FooterComponent],
  template: `
    <app-header></app-header>

    <div class="min-h-screen bg-gray-50 py-12 px-4">
      <div class="max-w-3xl mx-auto">
        <div class="bg-white p-8 rounded-2xl shadow-lg">
          <div class="text-center mb-8">
            <h1 class="text-3xl font-bold text-secondary mb-2">Upload Medical Report</h1>
            <p class="text-gray-600">Upload your blood report for AI-powered health analysis</p>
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

          @if (!analyzing) {
            <div class="border-2 border-dashed border-gray-300 rounded-2xl p-12 text-center hover:border-primary transition-all cursor-pointer"
                 (click)="fileInput.click()"
                 (dragover)="onDragOver($event)"
                 (drop)="onDrop($event)">
              <input
                #fileInput
                type="file"
                accept=".pdf"
                (change)="onFileSelected($event)"
                class="hidden">

              @if (selectedFile) {
                <svg class="w-16 h-16 text-green-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <h3 class="text-xl font-semibold text-secondary mb-2">{{ selectedFile.name }}</h3>
                <p class="text-gray-600 mb-4">{{ formatFileSize(selectedFile.size) }}</p>
                <button
                  (click)="clearFile($event)"
                  class="text-primary hover:underline text-sm">
                  Choose different file
                </button>
              } @else {
                <svg class="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                </svg>
                <h3 class="text-xl font-semibold text-secondary mb-2">Drop your PDF here</h3>
                <p class="text-gray-600 mb-4">or click to browse</p>
                <p class="text-sm text-gray-500">Supported format: PDF (Max 10MB)</p>
              }
            </div>

            @if (selectedFile) {
              <button
                (click)="handleUpload()"
                [disabled]="uploading"
                class="w-full mt-6 bg-primary text-white py-4 rounded-xl font-semibold hover:bg-opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                @if (uploading) {
                  <span>Uploading...</span>
                } @else {
                  <span>Upload & Analyze Report</span>
                }
              </button>
            }
          } @else {
            <div class="text-center py-12">
              <div class="animate-spin w-16 h-16 border-4 border-primary border-t-transparent rounded-full mx-auto mb-6"></div>
              <h3 class="text-2xl font-bold text-secondary mb-2">Analyzing Your Report</h3>
              <p class="text-gray-600 mb-4">AI is extracting health metrics from your report...</p>
              <div class="max-w-md mx-auto space-y-2">
                <div class="flex items-center justify-between text-sm">
                  <span class="text-gray-600">Extracting blood pressure</span>
                  <span class="text-green-600">✓</span>
                </div>
                <div class="flex items-center justify-between text-sm">
                  <span class="text-gray-600">Analyzing cholesterol levels</span>
                  <span class="text-green-600">✓</span>
                </div>
                <div class="flex items-center justify-between text-sm">
                  <span class="text-gray-600">Processing blood sugar data</span>
                  <span class="text-blue-600 animate-pulse">...</span>
                </div>
                <div class="flex items-center justify-between text-sm">
                  <span class="text-gray-600">Generating recommendations</span>
                  <span class="text-gray-400">•</span>
                </div>
              </div>
            </div>
          }

          <div class="mt-8 bg-blue-50 p-6 rounded-xl">
            <h3 class="font-semibold text-secondary mb-3">What we analyze:</h3>
            <ul class="space-y-2 text-sm text-gray-700">
              <li class="flex items-start">
                <svg class="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
                Blood pressure (systolic & diastolic)
              </li>
              <li class="flex items-start">
                <svg class="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
                Blood sugar and glucose levels
              </li>
              <li class="flex items-start">
                <svg class="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
                Cholesterol (Total, LDL, HDL)
              </li>
              <li class="flex items-start">
                <svg class="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
                Triglycerides and heart rate
              </li>
              <li class="flex items-start">
                <svg class="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
                Overall heart health assessment
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <app-footer></app-footer>
  `
})
export class UploadReportComponent {
  selectedFile: File | null = null;
  uploading = false;
  analyzing = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private supabaseService: SupabaseService,
    private router: Router
  ) {}

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file && file.type === 'application/pdf') {
      if (file.size <= 10 * 1024 * 1024) {
        this.selectedFile = file;
        this.errorMessage = '';
      } else {
        this.errorMessage = 'File size must be less than 10MB';
      }
    } else {
      this.errorMessage = 'Please select a PDF file';
    }
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (file.type === 'application/pdf') {
        if (file.size <= 10 * 1024 * 1024) {
          this.selectedFile = file;
          this.errorMessage = '';
        } else {
          this.errorMessage = 'File size must be less than 10MB';
        }
      } else {
        this.errorMessage = 'Please select a PDF file';
      }
    }
  }

  clearFile(event: Event) {
    event.stopPropagation();
    this.selectedFile = null;
  }

  formatFileSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  }

  async handleUpload() {
    if (!this.selectedFile) return;

    const user = this.supabaseService.currentUser;
    if (!user) {
      this.errorMessage = 'Please log in to upload reports';
      return;
    }

    this.uploading = true;
    this.errorMessage = '';

    const { data: report, error } = await this.supabaseService.uploadReport(user.id, this.selectedFile);

    this.uploading = false;

    if (error) {
      this.errorMessage = error.message;
      return;
    }

    if (report) {
      this.analyzing = true;
      await this.simulateAnalysis(report.id, user.id);
    }
  }

  async simulateAnalysis(reportId: string, userId: string) {
    await new Promise(resolve => setTimeout(resolve, 3000));

    const mockVitals = {
      user_id: userId,
      report_id: reportId,
      blood_pressure_systolic: 125,
      blood_pressure_diastolic: 82,
      blood_sugar: 105,
      cholesterol_total: 195,
      cholesterol_ldl: 115,
      cholesterol_hdl: 55,
      triglycerides: 140,
      heart_rate: 72
    };

    await this.supabaseService.insertVitals(mockVitals);

    const healthScore = 72;
    const aiSummary = "Your heart health is moderate. Blood pressure is slightly elevated. Cholesterol levels are within acceptable range. Maintain daily walks and reduce salt intake. Consider consulting your doctor about blood pressure management.";

    await this.supabaseService.updateReport(reportId, {
      analysis_status: 'completed',
      health_score: healthScore,
      risk_level: 'moderate',
      ai_summary: aiSummary
    });

    const recommendations = [
      {
        user_id: userId,
        report_id: reportId,
        category: 'diet',
        title: 'Reduce Salt Intake',
        description: 'Limit sodium to 2,300mg per day to help manage blood pressure',
        priority: 'high'
      },
      {
        user_id: userId,
        report_id: reportId,
        category: 'exercise',
        title: 'Daily Walking',
        description: '30 minutes of brisk walking daily to improve cardiovascular health',
        priority: 'high'
      },
      {
        user_id: userId,
        report_id: reportId,
        category: 'lifestyle',
        title: 'Stress Management',
        description: 'Practice meditation or yoga to reduce stress levels',
        priority: 'medium'
      }
    ];

    await this.supabaseService.insertRecommendations(recommendations);

    this.analyzing = false;
    this.successMessage = 'Analysis complete! Redirecting to dashboard...';

    setTimeout(() => {
      this.router.navigate(['/dashboard']);
    }, 2000);
  }
}
