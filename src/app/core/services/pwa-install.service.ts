import { Injectable, signal, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';

export type InstallPlatform = 'android' | 'ios' | 'desktop' | 'already-installed';

@Injectable({ providedIn: 'root' })
export class PwaInstallService {
  private deferredPrompt: any = null;
  private platformId = inject(PLATFORM_ID);

  readonly platform: InstallPlatform = this.detectPlatform();

  showIosModal = signal(false);

  private translate = inject(TranslateService);

  constructor() {
    if (!isPlatformBrowser(this.platformId)) return;
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferredPrompt = e;
    });
  }

  /**
   * Appelé au clic sur le bouton "Télécharger / Installer".
   * - Android/Desktop : déclenche le prompt natif d'installation PWA
   * - iOS : ouvre la modale d'instructions
   * - Déjà installé : ne fait rien
   */
  async handleInstallClick(): Promise<void> {
    if (this.platform === 'already-installed') return;

    if (this.platform === 'ios') {
      this.showIosModal.set(true);
      return;
    }

    if (this.deferredPrompt) {
      this.deferredPrompt.prompt();
      await this.deferredPrompt.userChoice;
      this.deferredPrompt = null;
      return;
    }

    // Fallback desktop sans prompt (navigateur non compatible ou déjà installé)
    this.showIosModal.set(true);
  }

  closeIosModal(): void {
    this.showIosModal.set(false);
  }

  /** Libellé et icône du bouton selon la plateforme */
  get buttonLabel(): string {
    if (this.platform === 'already-installed') {
      return this.translate.instant('HOME.BTN_INSTALLED_APP');
    }
    return this.translate.instant('HOME.BTN_INSTALL_APP');
  }

  get buttonIcon(): string {
    switch (this.platform) {
      case 'ios':   return 'fa-apple';
      case 'android': return 'fa-android';
      default:      return 'fa-download';
    }
  }

  // ── Détection ────────────────────────────────────────────────────

  private detectPlatform(): InstallPlatform {
    if (!isPlatformBrowser(this.platformId)) return 'desktop';

    const ua = navigator.userAgent.toLowerCase();

    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true;
    if (isStandalone) return 'already-installed';

    if (/iphone|ipad|ipod/.test(ua)) return 'ios';
    if (/android/.test(ua)) return 'android';

    return 'desktop';
  }
}
