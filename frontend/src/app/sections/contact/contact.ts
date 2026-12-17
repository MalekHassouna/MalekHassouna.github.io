import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  signal,
} from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { I18n } from '../../i18n/i18n';
import { Icon } from '../../shared/icon/icon';
import { Reveal } from '../../shared/reveal';

@Component({
  imports: [FormsModule, Icon, Reveal],
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './contact.scss',
  templateUrl: './contact.html',
})
export class Contact {
  protected readonly i18n = inject(I18n);
  protected readonly copied = signal(false);
  /** Le visiteur a envoyé le formulaire : on affiche l'adresse en solution de repli */
  protected readonly sent = signal(false);

  protected form = { name: '', company: '', message: '' };

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private copyTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.copyTimer));
  }

  // Pour l'instant, le formulaire prépare un e-mail dans la messagerie du visiteur.
  // À l'étape back-end, il enverra le message à l'API Node.js (stocké dans MongoDB).
  protected send(f: NgForm): void {
    if (f.invalid) {
      // Le focus va au premier champ en erreur (les messages s'affichent au même moment)
      setTimeout(() =>
        this.host.nativeElement.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
      );
      return;
    }
    const t = this.i18n.t();
    const who = this.form.name.trim();
    const company = this.form.company.trim();
    const colon = t.lang === 'fr' ? ' :' : ':';
    const subject = `${t.ui.contact.subject}${colon} ${who}${company ? ' (' + company + ')' : ''}`;
    const body = `${this.form.message.trim()}\n\n${who}${company ? '\n' + company : ''}`;
    window.location.href = `mailto:${t.profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    this.sent.set(true);
  }

  protected async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.i18n.t().profile.email);
      this.copied.set(true);
      clearTimeout(this.copyTimer);
      this.copyTimer = setTimeout(() => this.copied.set(false), 2200);
    } catch {
      // presse-papiers indisponible : l'adresse reste visible et sélectionnable
    }
  }
}
