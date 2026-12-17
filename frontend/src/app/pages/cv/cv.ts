import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { I18n } from '../../i18n/i18n';
import { Icon } from '../../shared/icon/icon';

@Component({
  imports: [RouterLink, Icon],
  selector: 'app-cv',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './cv.scss',
  templateUrl: './cv.html',
})
export class Cv {
  protected readonly i18n = inject(I18n);
  private readonly sanitizer = inject(DomSanitizer);

  // Les navigateurs mobiles n'affichent pas un PDF intégré : on ne charge l'aperçu que sur ordinateur.
  // null tant que la page n'est pas affichée dans le navigateur (pré-rendu au build).
  protected readonly desktop = signal<boolean | null>(null);

  constructor() {
    afterNextRender(() =>
      this.desktop.set(
        window.matchMedia?.('(min-width: 761px) and (pointer: fine)').matches ?? true,
      ),
    );
  }

  // Le PDF vient de notre propre dossier public/ : on peut l'afficher dans un <iframe>
  protected readonly pdfUrl = computed(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(`${this.i18n.t().profile.cv.file}#view=FitH`),
  );
}
