import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID, Service, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark';

/**
 * Gère le thème clair / sombre.
 * - lit le choix enregistré (ou la préférence du système)
 * - applique data-theme="light|dark" sur <html>
 * - mémorise le choix dans le navigateur
 */
@Service()
export class Theme {
  /** Faux pendant le pré-rendu des pages au build : pas de stockage ni de préférences système */
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  readonly mode = signal<ThemeMode>(this.initialMode());

  constructor() {
    this.apply(this.mode());
  }

  toggle(): void {
    this.set(this.mode() === 'dark' ? 'light' : 'dark');
  }

  set(mode: ThemeMode): void {
    this.mode.set(mode);
    this.apply(mode);
    if (!this.browser) return;
    try {
      localStorage.setItem('theme', mode);
    } catch {
      // stockage indisponible (navigation privée) : on ignore
    }
  }

  private initialMode(): ThemeMode {
    if (!this.browser) return 'light';
    try {
      const saved = localStorage.getItem('theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // stockage indisponible : on suit le système
    }
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  private apply(mode: ThemeMode): void {
    if (!this.browser) return;
    document.documentElement.dataset['theme'] = mode;
    // Couleur de la barre du navigateur sur mobile
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', mode === 'dark' ? '#0b1626' : '#f5f7fa');
  }
}
