import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../../i18n/i18n';
import { Icon } from '../../shared/icon/icon';
import { Reveal } from '../../shared/reveal';

@Component({
  imports: [Icon, Reveal],
  selector: 'app-skills',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './skills.scss',
  templateUrl: './skills.html',
})
export class Skills {
  protected readonly i18n = inject(I18n);
}
