import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { I18n } from '../../i18n/i18n';
import type { Lang } from '../../i18n/content';
import { Theme } from '../../services/theme';
import { Scrollspy } from '../../services/scrollspy';
import { Icon } from '../../shared/icon/icon';
import { goToSection } from '../../shared/scroll';

@Component({
  imports: [RouterLink, RouterLinkActive, Icon],
  selector: 'app-navbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './navbar.scss',
  templateUrl: './navbar.html',
  host: {
    '(window:scroll)': 'onScroll()',
    '(document:keydown.escape)': 'onEscape()',
  },
})
export class Navbar {
  protected readonly i18n = inject(I18n);
  protected readonly theme = inject(Theme);
  protected readonly spy = inject(Scrollspy);

  protected readonly langs: Lang[] = ['fr', 'en'];
  protected readonly menuOpen = signal(false);
  protected readonly scrolled = signal(false);

  private readonly burger = viewChild.required<ElementRef<HTMLButtonElement>>('burger');

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  /** Échap ferme le menu et rend le focus au bouton qui l'a ouvert */
  protected onEscape(): void {
    if (!this.menuOpen()) return;
    this.closeMenu();
    this.burger().nativeElement.focus();
  }

  /** Lien de section : sur l'accueil, on fait défiler (et on place le focus) nous-mêmes */
  protected goTo(id: string): void {
    this.closeMenu();
    if (this.i18n.onHome()) goToSection(id);
  }

  protected onScroll(): void {
    const scrolled = window.scrollY > 8;
    if (scrolled !== this.scrolled()) this.scrolled.set(scrolled);
    if (this.menuOpen()) this.closeMenu();
  }
}
