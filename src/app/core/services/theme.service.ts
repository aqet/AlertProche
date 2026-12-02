import { Injectable, signal, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type Theme = 'dark' | 'light';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly THEME_KEY = 'ap_theme';
  private platformId = inject(PLATFORM_ID);

  currentTheme = signal<Theme>('light');

  constructor() {
    this.loadTheme();
  }

  private loadTheme(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const saved = localStorage.getItem(this.THEME_KEY) as Theme | null;
    const theme = saved || 'light';
    this.applyTheme(theme);
  }

  toggleTheme(): void {
    const next: Theme = this.currentTheme() === 'dark' ? 'light' : 'dark';
    this.applyTheme(next);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.THEME_KEY, next);
    }
  }

  private applyTheme(theme: Theme): void {
    this.currentTheme.set(theme);
    if (isPlatformBrowser(this.platformId)) {
      document.documentElement.setAttribute('data-theme', theme);
    }
  }
}
