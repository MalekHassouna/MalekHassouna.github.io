import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { I18n } from '../../i18n/i18n';
import { Icon } from '../../shared/icon/icon';

/** Bouton flottant « Revenir en haut », affiché après un peu de défilement */
@Component({
  selector: 'app-back-to-top',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(window:scroll)': 'onScroll()' },
  template: `
    <button
      type="button"
      [class.shown]="shown()"
      [attr.tabindex]="shown() ? null : -1"
      [attr.aria-hidden]="!shown()"
      (click)="toTop()"
      [attr.aria-label]="i18n.t().ui.backToTop"
    >
      <app-icon name="arrow-up" />
    </button>
  `,
  styles: `
    button {
      position: fixed;
      right: clamp(1rem, 3vw, 2rem);
      bottom: clamp(1rem, 3vw, 2rem);
      z-index: 40;
      display: grid;
      place-items: center;
      width: 2.9rem;
      height: 2.9rem;
      border: 1px solid var(--line-strong);
      border-radius: 50%;
      background: var(--surface);
      color: var(--ink);
      font-size: 1.15rem;
      box-shadow: var(--shadow-m);
      cursor: pointer;
      opacity: 0;
      transform: translateY(12px);
      pointer-events: none;
      transition:
        opacity 0.25s,
        transform 0.25s var(--ease),
        border-color 0.2s;
    }
    button.shown {
      opacity: 1;
      transform: none;
      pointer-events: auto;
    }
    button:hover {
      border-color: var(--accent);
      color: var(--accent);
    }
  `,
})
export class BackToTop {
  protected readonly i18n = inject(I18n);
  protected readonly shown = signal(false);

  protected onScroll(): void {
    const shown = window.scrollY > 900;
    if (shown !== this.shown()) this.shown.set(shown);
  }

  protected toTop(): void {
    window.scrollTo({ top: 0 });
    document.querySelector<HTMLElement>('.brand')?.focus({ preventScroll: true });
  }
}
