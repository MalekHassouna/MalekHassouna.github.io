import { Service, signal } from '@angular/core';

/**
 * Suit la section visible pendant le défilement de la page d'accueil,
 * pour souligner le bon lien dans le menu.
 */
@Service()
export class Scrollspy {
  /** id de la section courante ('' en haut de page ou hors de l'accueil) */
  readonly active = signal('');

  private ids: string[] = [];
  private frame = 0;
  private readonly onScroll = () => {
    if (this.frame) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      this.update();
    });
  };

  start(ids: string[]): void {
    this.ids = ids;
    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('resize', this.onScroll, { passive: true });
    this.update();
  }

  stop(): void {
    // Jamais démarré (pré-rendu au build, où window n'existe pas) : rien à arrêter
    if (!this.ids.length) return;
    this.ids = [];
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onScroll);
    cancelAnimationFrame(this.frame);
    this.frame = 0;
    this.active.set('');
  }

  private update(): void {
    // Ligne de repère à 35 % de la hauteur de l'écran
    const line = window.innerHeight * 0.35;
    let current = '';
    for (const id of this.ids) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= line) current = id;
    }
    // En bas de page, la dernière section est forcément la section active
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom && this.ids.length) current = this.ids[this.ids.length - 1];
    this.active.set(current);
  }
}
