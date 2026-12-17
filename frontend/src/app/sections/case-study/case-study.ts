import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../../i18n/i18n';
import { Icon } from '../../shared/icon/icon';
import { Reveal } from '../../shared/reveal';

/** Étude de cas détaillée de la plateforme NSICA-IA (Groupe Adonis) */
@Component({
  imports: [Icon, Reveal],
  selector: 'app-case-study',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './case-study.scss',
  templateUrl: './case-study.html',
})
export class CaseStudy {
  protected readonly i18n = inject(I18n);
}
