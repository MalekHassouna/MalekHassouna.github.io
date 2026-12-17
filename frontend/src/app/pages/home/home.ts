import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
} from '@angular/core';
import { SECTION_IDS } from '../../i18n/content';
import { Scrollspy } from '../../services/scrollspy';
import { Hero } from '../../sections/hero/hero';
import { LogoStrip } from '../../sections/logo-strip/logo-strip';
import { About } from '../../sections/about/about';
import { Experience } from '../../sections/experience/experience';
import { CaseStudy } from '../../sections/case-study/case-study';
import { Projects } from '../../sections/projects/projects';
import { Skills } from '../../sections/skills/skills';
import { Education } from '../../sections/education/education';
import { Contact } from '../../sections/contact/contact';

@Component({
  imports: [Hero, LogoStrip, About, Experience, CaseStudy, Projects, Skills, Education, Contact],
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
})
export class Home {
  constructor() {
    const spy = inject(Scrollspy);
    // Le menu souligne la section visible tant que l'accueil est affiché
    afterNextRender(() => spy.start([...SECTION_IDS]));
    inject(DestroyRef).onDestroy(() => spy.stop());
  }
}
