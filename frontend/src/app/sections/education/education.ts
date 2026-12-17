import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../../i18n/i18n';
import { Icon } from '../../shared/icon/icon';
import { Reveal } from '../../shared/reveal';

@Component({
  imports: [Icon, Reveal],
  selector: 'app-education',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './education.scss',
  templateUrl: './education.html',
})
export class Education {
  protected readonly i18n = inject(I18n);
}
