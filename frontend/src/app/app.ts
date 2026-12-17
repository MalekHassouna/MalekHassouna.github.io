import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './layout/navbar/navbar';
import { Footer } from './layout/footer/footer';
import { BackToTop } from './layout/back-to-top/back-to-top';
import { I18n } from './i18n/i18n';

@Component({
  imports: [RouterOutlet, Navbar, Footer, BackToTop],
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly i18n = inject(I18n);

  /**
   * Lien d'évitement : avec <base href="/">, un simple href="#contenu" quitterait la page CV.
   * On place donc le focus nous-mêmes sur le contenu principal.
   */
  protected skipToMain(event: Event, main: HTMLElement): void {
    event.preventDefault();
    main.focus({ preventScroll: true });
    main.scrollIntoView();
  }
}
