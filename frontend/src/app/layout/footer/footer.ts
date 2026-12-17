import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../../i18n/i18n';
import { Icon } from '../../shared/icon/icon';
import { goToSection } from '../../shared/scroll';

@Component({
  imports: [RouterLink, Icon],
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly i18n = inject(I18n);
  protected readonly year = new Date().getFullYear();

  protected goTo(id: string): void {
    if (this.i18n.onHome()) goToSection(id);
  }
}
