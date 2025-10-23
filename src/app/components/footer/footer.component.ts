import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="bg-secondary text-white py-12">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 class="text-xl font-bold mb-4">Golden Hour</h3>
            <p class="text-gray-300">Every second counts. Every action saves a life.</p>
            <p class="mt-4 text-gray-300">Emergency medical guidance and health tracking platform.</p>
          </div>

          <div>
            <h4 class="text-lg font-semibold mb-4">Quick Links</h4>
            <ul class="space-y-2 text-gray-300">
              <li><a href="#about" class="hover:text-white transition-colors">About Golden Hour</a></li>
              <li><a href="#symptoms" class="hover:text-white transition-colors">Heart Attack Symptoms</a></li>
              <li><a href="#prevention" class="hover:text-white transition-colors">Prevention Tips</a></li>
              <li><a href="#contact" class="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 class="text-lg font-semibold mb-4">Emergency Contacts</h4>
            <div class="space-y-3">
              <a href="tel:108"
                 class="flex items-center space-x-3 bg-primary px-4 py-3 rounded-2xl hover:bg-opacity-90 transition-all">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
                <div>
                  <div class="text-sm">Emergency Ambulance</div>
                  <div class="text-xl font-bold">108</div>
                </div>
              </a>

              <button
                class="w-full bg-white text-secondary px-4 py-3 rounded-2xl hover:bg-opacity-90 transition-all font-semibold">
                Download Mobile App
              </button>
            </div>
          </div>
        </div>

        <div class="border-t border-gray-600 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Golden Hour. All rights reserved. This is a medical awareness and tracking tool. Always consult healthcare professionals for medical advice.</p>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {}
