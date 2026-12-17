import { ChangeDetectionStrategy, Component, DestroyRef, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { I18n } from '../../i18n/i18n';
import { Icon } from '../../shared/icon/icon';

/** Page 404 : adresse inconnue, dans la langue de l'adresse (/en/… en anglais) */
@Component({
  imports: [RouterLink, Icon],
  selector: 'app-not-found',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t().ui.notFound;
    <section class="not-found" aria-labelledby="nf-title">
      <div class="container">
        <p class="code" aria-hidden="true">404</p>
        <span class="eyebrow">{{ t.eyebrow }}</span>
        <h1 id="nf-title">{{ t.title }}</h1>
        <p class="text">{{ t.text }}</p>
        <div class="actions">
          <a class="btn primary" [routerLink]="i18n.home()">
            <app-icon name="arrow-right" class="flip" />
            {{ t.home }}
          </a>
          <a class="btn" [routerLink]="i18n.cvPage()">
            <app-icon name="file" />
            {{ t.cv }}
          </a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .not-found {
      display: grid;
      align-items: center;
      min-height: calc(100svh - var(--nav-h) - 4rem);
      padding-block: 3rem 5rem;
    }
    .code {
      font: 700 clamp(5rem, 18vw, 9rem) / 1 var(--font-display);
      color: transparent;
      -webkit-text-stroke: 2px var(--line-strong);
      letter-spacing: -0.02em;
    }
    .eyebrow {
      display: flex;
      margin-top: 1.25rem;
    }
    h1 {
      margin-top: 0.75rem;
      font-size: clamp(2rem, 5vw, 2.9rem);
      font-weight: 700;
    }
    .text {
      max-width: 52ch;
      margin-top: 0.9rem;
      color: var(--muted);
      font-size: 1.1rem;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-top: 2rem;
    }
    .flip {
      transform: rotate(180deg);
    }
  `,
})
export class NotFound {
  protected readonly i18n = inject(I18n);

  constructor() {
    // Une page d'erreur ne doit pas apparaître dans les résultats de recherche
    const meta = inject(Meta);
    meta.updateTag({ name: 'robots', content: 'noindex' });
    inject(DestroyRef).onDestroy(() => meta.removeTag('name="robots"'));
  }
}
