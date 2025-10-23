import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PwaInstallService {
  private deferredPrompt: any = null;
  private isInstalledSubject = new BehaviorSubject<boolean>(false);
  public isInstalled$ = this.isInstalledSubject.asObservable();

  constructor() {
    this.checkIfInstalled();
    this.listenForInstallPrompt();
  }

  private checkIfInstalled() {
    if (window.matchMedia('(display-mode: standalone)').matches) {
      this.isInstalledSubject.next(true);
    }

    if ((window.navigator as any).standalone === true) {
      this.isInstalledSubject.next(true);
    }

    window.addEventListener('appinstalled', () => {
      this.isInstalledSubject.next(true);
    });
  }

  private listenForInstallPrompt() {
    window.addEventListener('beforeinstallprompt', (e: Event) => {
      e.preventDefault();
      this.deferredPrompt = e;
    });
  }

  async promptInstall(): Promise<boolean> {
    if (!this.deferredPrompt) {
      this.showManualInstallInstructions();
      return false;
    }

    this.deferredPrompt.prompt();

    const { outcome } = await this.deferredPrompt.userChoice;

    this.deferredPrompt = null;

    if (outcome === 'accepted') {
      this.isInstalledSubject.next(true);
      return true;
    }

    return false;
  }

  canInstall(): boolean {
    return this.deferredPrompt !== null;
  }

  isInstalled(): boolean {
    return this.isInstalledSubject.value;
  }

  private showManualInstallInstructions() {
    const userAgent = window.navigator.userAgent.toLowerCase();
    let message = '';

    if (/iphone|ipad|ipod/.test(userAgent)) {
      message = 'To install this app on iOS:\n\n1. Tap the Share button (square with arrow)\n2. Scroll down and tap "Add to Home Screen"\n3. Tap "Add" to confirm';
    } else if (/android/.test(userAgent)) {
      message = 'To install this app:\n\n1. Tap the menu button (⋮)\n2. Select "Install app" or "Add to Home screen"';
    } else {
      message = 'To install this app:\n\n1. Look for the install icon in your browser\'s address bar\n2. Click it to install the app';
    }

    alert(message);
  }
}
