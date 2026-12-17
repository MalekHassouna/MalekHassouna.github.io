import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../../i18n/i18n';
import { Reveal } from '../../shared/reveal';

/** Bandeau des logos : entreprises, partenaire industriel et écoles du parcours */
@Component({
  imports: [Reveal],
  selector: 'app-logo-strip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let strip = i18n.t().logoStrip;
    <section class="strip" aria-labelledby="strip-title">
      <div class="container">
        <h2 id="strip-title" class="overline">{{ strip.title }}</h2>
        <ul class="logos">
          @for (logo of strip.logos; track logo.src; let i = $index) {
            <li class="logo-tile" appReveal [revealDelay]="i * 50" [title]="logo.name">
              <img
                [src]="logo.src"
                [alt]="logo.name"
                [width]="logo.width"
                [height]="logo.height"
                loading="lazy"
              />
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .strip {
      padding-block: 0 clamp(3rem, 6vw, 4.5rem);
    }
    h2 {
      text-align: center;
      margin-bottom: 1.25rem;
    }
    .logos {
      display: grid;
      grid-template-columns: repeat(8, 1fr);
      gap: 0.75rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .logo-tile {
      --pad-x: 0.8rem;
      --pad-y: 0.45rem;
      height: 4.75rem;
      transition:
        border-color 0.25s,
        box-shadow 0.25s;
    }
    @media (hover: hover) {
      .logo-tile img {
        filter: grayscale(1);
        opacity: 0.75;
        transition:
          filter 0.3s,
          opacity 0.3s;
      }
      .logo-tile:hover {
        border-color: var(--line-strong);
        box-shadow: var(--shadow-m);
      }
      .logo-tile:hover img {
        filter: none;
        opacity: 1;
      }
    }
    @media (max-width: 960px) {
      .logos {
        grid-template-columns: repeat(4, 1fr);
      }
    }
    @media (max-width: 480px) {
      .logos {
        gap: 0.5rem;
      }
      .logo-tile {
        --pad-x: 0.55rem;
        --pad-y: 0.45rem;
        height: 3.5rem;
      }
    }
  `,
})
export class LogoStrip {
  protected readonly i18n = inject(I18n);
}
