import { Injectable, signal, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  currentLang = signal<'fr' | 'en'>('fr');
  private platformId = inject(PLATFORM_ID);

  constructor(private translate: TranslateService) {
    if (!isPlatformBrowser(this.platformId)) {
      // Côté serveur : langue par défaut sans accès au DOM ni à localStorage
      this.translate.use('fr');
      return;
    }
    const saved = localStorage.getItem('lang') as 'fr' | 'en' | null;
    const browserLang = navigator.language.startsWith('en') ? 'en' : 'fr';
    const lang: 'fr' | 'en' = saved ?? browserLang;
    this.setLanguage(lang);
  }

  setLanguage(lang: 'fr' | 'en'): void {
    this.currentLang.set(lang);
    this.translate.use(lang);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('lang', lang);
      document.documentElement.lang = lang;
    }
  }

  getSupportedLangs(): string[] {
    return ['fr', 'en'];
  }
}
