import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../../i18n/i18n';
import { Icon } from '../../shared/icon/icon';
import { Reveal } from '../../shared/reveal';
import { goToSection } from '../../shared/scroll';

@Component({
  imports: [RouterLink, Icon, Reveal],
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './hero.scss',
  templateUrl: './hero.html',
})
export class Hero {
  protected readonly i18n = inject(I18n);
  protected readonly goTo = goToSection;
}
