import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HOSTING } from '../../i18n/content';
import { I18n } from '../../i18n/i18n';
import { Icon } from '../../shared/icon/icon';

/** Mentions légales (obligatoires pour un site publié en France) */
@Component({
  imports: [RouterLink, Icon],
  selector: 'app-legal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t();
    <section class="legal" aria-labelledby="legal-title">
      <div class="container">
        <a class="back link-arrow" [routerLink]="i18n.home()">
          <app-icon name="arrow-right" class="flip" />
          {{ t.ui.cv.back }}
        </a>
        <span class="eyebrow">{{ t.ui.legal.eyebrow }}</span>
        <h1 id="legal-title">{{ t.legal.title }}</h1>
        <p class="updated">{{ t.legal.updated }}</p>

        @for (s of sections(); track s.title) {
          <div class="block">
            <h2>{{ s.title }}</h2>
            @for (p of s.paragraphs; track $index) {
              <p [innerHTML]="p"></p>
            }
          </div>
        }
      </div>
    </section>
  `,
  styles: `
    .legal {
      padding-block: 2rem 5rem;
    }
    .container {
      max-width: 46rem;
    }
    .back {
      display: inline-flex;
      margin-bottom: 1.75rem;
      font-size: 0.92rem;
      .flip {
        transform: rotate(180deg);
      }
    }
    .eyebrow {
      display: flex;
    }
    h1 {
      margin-top: 0.75rem;
      font-size: clamp(2.1rem, 5vw, 3.1rem);
      font-weight: 700;
    }
    .updated {
      margin-top: 0.5rem;
      color: var(--muted);
      font-size: 0.93rem;
    }
    .block {
      margin-top: 2.25rem;
      padding-top: 1.5rem;
      border-top: 1px solid var(--line);
      h2 {
        font-size: 1.3rem;
        font-weight: 600;
      }
      p {
        margin-top: 0.75rem;
        color: var(--ink-soft);
      }
    }
  `,
})
export class Legal {
  protected readonly i18n = inject(I18n);

  /** Le paragraphe {hosting} reçoit les coordonnées de l'hébergeur, ou une mention d'attente */
  protected readonly sections = computed(() => {
    const t = this.i18n.t();
    const hosting = HOSTING.name
      ? `<strong>${HOSTING.name}</strong>, ${HOSTING.address} (${HOSTING.website})`
      : t.ui.legal.hostingPending;
    return t.legal.sections.map((s) => ({
      ...s,
      paragraphs: s.paragraphs.map((p) => (p === '{hosting}' ? hosting : p)),
    }));
  });
}
