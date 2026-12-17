import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../../i18n/i18n';
import { Icon } from '../../shared/icon/icon';
import { Reveal } from '../../shared/reveal';

@Component({
  imports: [RouterLink, Icon, Reveal],
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './about.scss',
  templateUrl: './about.html',
})
export class About {
  protected readonly i18n = inject(I18n);
}
