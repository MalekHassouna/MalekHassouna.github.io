import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  signal,
} from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { I18n } from '../../i18n/i18n';
import { CONTACT_LIMITS, ContactApi, type ContactField } from '../../services/contact-api';
import { Icon } from '../../shared/icon/icon';
import { Reveal } from '../../shared/reveal';

type Failure = 'invalid' | 'rate_limited' | 'unavailable';

const EMPTY_FORM = { name: '', email: '', company: '', message: '', website: '' };

@Component({
  imports: [FormsModule, RouterLink, Icon, Reveal],
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './contact.scss',
  templateUrl: './contact.html',
})
export class Contact {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(ContactApi);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly limits = CONTACT_LIMITS;
  protected readonly copied = signal(false);
  /** idle : formulaire affiché ; sending : envoi en cours ; sent : confirmation affichée */
  protected readonly status = signal<'idle' | 'sending' | 'sent'>('idle');
  /** Raison du dernier échec d'envoi, affichée au-dessus du bouton */
  protected readonly failure = signal<Failure | null>(null);
  /** Champs refusés par l'API (sa validation est la référence) */
  protected readonly serverErrors = signal<Partial<Record<ContactField, string>>>({});

  protected form = { ...EMPTY_FORM };

  private copyTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.copyTimer));
  }

  protected async send(f: NgForm): Promise<void> {
    if (this.status() === 'sending') return; // double clic : un seul envoi
    this.failure.set(null);
    this.serverErrors.set({});

    if (f.invalid) {
      this.focus('[aria-invalid="true"]');
      return;
    }

    this.status.set('sending');
    const result = await this.api.send({
      name: this.form.name.trim(),
      email: this.form.email.trim(),
      company: this.form.company.trim(),
      message: this.form.message.trim(),
      lang: this.i18n.lang(),
      website: this.form.website,
    });

    if (result.status === 'sent') {
      f.resetForm();
      this.form = { ...EMPTY_FORM };
      this.status.set('sent');
      this.focus('.success'); // le lecteur d'écran annonce la confirmation
      return;
    }

    this.status.set('idle');
    this.failure.set(result.status);
    if (result.status === 'invalid') {
      this.serverErrors.set(result.fields);
      this.focus('[aria-invalid="true"]');
    }
  }

  /** Après la confirmation : formulaire vide, focus sur le premier champ */
  protected sendAnother(): void {
    this.status.set('idle');
    this.focus('#c-name');
  }

  /** Le visiteur corrige un champ refusé par l'API : l'erreur disparaît */
  protected clearServerError(field: ContactField): void {
    if (!this.serverErrors()[field]) return;
    this.serverErrors.update(({ [field]: _removed, ...rest }) => rest);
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

  /** Focus après l'affichage (les messages d'erreur et la confirmation apparaissent au même moment) */
  private focus(selector: string): void {
    setTimeout(() => this.host.nativeElement.querySelector<HTMLElement>(selector)?.focus());
  }
}
