import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { I18n } from '../../i18n/i18n';
import { Icon } from '../../shared/icon/icon';
import { Reveal } from '../../shared/reveal';

@Component({
  imports: [Icon, Reveal],
  selector: 'app-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './projects.scss',
  templateUrl: './projects.html',
})
export class Projects {
  protected readonly i18n = inject(I18n);
  protected readonly featured = computed(() => this.i18n.t().projects.find((p) => p.featured));
  protected readonly others = computed(() => this.i18n.t().projects.filter((p) => !p.featured));
}
