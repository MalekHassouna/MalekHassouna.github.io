import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { Content, SECTION_IDS } from './i18n/content';
import { EN } from './i18n/en';
import { FR } from './i18n/fr';
import { I18n, langFromUrl, pageFromPath } from './i18n/i18n';
import { Home } from './pages/home/home';
import { Theme } from './services/theme';

async function setUp() {
  await TestBed.configureTestingModule({
    imports: [App],
    providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
  }).compileComponents();
}

describe('App', () => {
  beforeEach(setUp);

  it('affiche un lien de menu par section, plus le lien vers le CV', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('#menu-principal ul a').length).toBe(SECTION_IDS.length);
    expect(el.querySelector('#menu-principal a.cv-btn')?.getAttribute('href')).toBe('/cv');
  });

  it('propose les deux langues dans la barre de navigation', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const links = [...(fixture.nativeElement as HTMLElement).querySelectorAll('.lang a')];
    expect(links.map((a) => a.textContent?.trim())).toEqual(['FR', 'EN']);
    expect(links[1].getAttribute('href')).toBe('/en');
  });

  it('passe en anglais sur /en : textes, lien CV et langue du document', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/en');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(TestBed.inject(I18n).lang()).toBe('en');
    expect(document.documentElement.lang).toBe('en');
    expect(el.querySelector('h1')?.textContent).toContain(EN.profile.name);
    expect(el.querySelector('#menu-principal a.cv-btn')?.getAttribute('href')).toBe('/en/cv');
    expect(el.querySelector('#experience h2')?.textContent).toContain(EN.ui.experience.title);
  });

  it('affiche la page 404 dans la langue de l’adresse, avec un lien vers l’autre langue', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/en/nimporte-quoi');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('could not be found');
    expect(el.querySelector('.lang a[hreflang="fr"]')?.getAttribute('href')).toBe('/');
  });
});

describe('Accueil', () => {
  beforeEach(setUp);

  it('affiche le nom en titre principal et toutes les sections du menu', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('h1').length).toBe(1);
    expect(el.querySelector('h1')?.textContent).toContain(FR.profile.name);
    for (const id of SECTION_IDS) {
      expect(el.querySelector(`section#${id}`), `section #${id}`).not.toBeNull();
    }
  });

  it('affiche toutes les expériences avec leur logo, tous les projets et toutes les compétences', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('#experience .timeline > li').length).toBe(FR.experiences.length);
    expect(el.querySelectorAll('#experience .company-logo img').length).toBe(FR.experiences.length);
    expect(el.querySelectorAll('#projects .featured, #projects .project').length).toBe(
      FR.projects.length,
    );
    expect(el.querySelectorAll('#skills .group').length).toBe(FR.skills.length);
    expect(el.querySelectorAll('.strip .logos img').length).toBe(FR.logoStrip.logos.length);
  });

  it('donne un texte alternatif aux deux photos', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const photos = el.querySelectorAll<HTMLImageElement>('.visual .frame img, .photo img');
    expect(photos.length).toBe(2);
    photos.forEach((img) => expect(img.alt.length).toBeGreaterThan(10));
  });

  it('affiche les erreurs du formulaire de contact à l’envoi vide', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    el.querySelector<HTMLButtonElement>('#contact button[type="submit"]')!.click();
    await fixture.whenStable();

    expect(el.querySelectorAll('#contact .error').length).toBe(3);
    expect(el.querySelector('#c-name')?.getAttribute('aria-invalid')).toBe('true');
    expect(el.querySelector('#c-email')?.getAttribute('aria-invalid')).toBe('true');
    // Rien n'est envoyé tant que le formulaire est invalide
    TestBed.inject(HttpTestingController).verify();
  });
});

describe('Formulaire de contact', () => {
  beforeEach(setUp);

  async function openForm() {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const fill = (selector: string, value: string) => {
      const input = el.querySelector<HTMLInputElement | HTMLTextAreaElement>(selector)!;
      input.value = value;
      input.dispatchEvent(new Event('input'));
    };
    fill('#c-name', '  Julie Martin ');
    fill('#c-email', 'julie.martin@entreprise.fr');
    fill('#c-message', 'Bonjour Malek, parlons d’un poste en IA générative.');
    const submit = () =>
      el.querySelector<HTMLButtonElement>('#contact button[type="submit"]')!.click();
    return { fixture, el, fill, submit, http: TestBed.inject(HttpTestingController) };
  }

  it('envoie le message à l’API puis affiche la confirmation', async () => {
    const { fixture, el, submit, http } = await openForm();
    submit();
    submit(); // double clic : une seule requête
    const req = http.expectOne('/api/contact');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      name: 'Julie Martin',
      email: 'julie.martin@entreprise.fr',
      company: '',
      message: 'Bonjour Malek, parlons d’un poste en IA générative.',
      lang: 'fr',
      website: '',
    });
    req.flush({ status: 'sent' }, { status: 201, statusText: 'Created' });
    await fixture.whenStable();

    expect(el.querySelector('#contact .success h3')?.textContent).toContain('Message envoyé');
    expect(el.querySelector('#c-name')).toBeNull();
    http.verify();
  });

  it('propose l’e-mail direct si l’API est indisponible', async () => {
    const { fixture, el, submit, http } = await openForm();
    submit();
    http
      .expectOne('/api/contact')
      .flush({ error: 'unavailable' }, { status: 503, statusText: 'Service Unavailable' });
    await fixture.whenStable();

    const alert = el.querySelector('#contact [role="alert"]');
    expect(alert?.textContent).toContain('L’envoi n’a pas abouti');
    expect(alert?.querySelector('a')?.getAttribute('href')).toBe('mailto:' + FR.profile.email);
    // Les champs restent remplis pour réessayer
    expect(el.querySelector<HTMLInputElement>('#c-email')?.value).toBe(
      'julie.martin@entreprise.fr',
    );
  });

  it('propose aussi l’e-mail direct si le réseau est coupé', async () => {
    const { fixture, el, submit, http } = await openForm();
    submit();
    http.expectOne('/api/contact').error(new ProgressEvent('error'));
    await fixture.whenStable();
    expect(el.querySelector('#contact [role="alert"]')?.textContent).toContain('n’a pas abouti');
  });

  it('affiche sur le bon champ une erreur renvoyée par l’API', async () => {
    const { fixture, el, fill, submit, http } = await openForm();
    submit();
    http
      .expectOne('/api/contact')
      .flush(
        { error: 'validation_error', fields: { email: 'invalid' } },
        { status: 400, statusText: 'Bad Request' },
      );
    await fixture.whenStable();

    expect(el.querySelector('#c-email')?.getAttribute('aria-invalid')).toBe('true');
    expect(el.querySelector('#contact [role="alert"]')?.textContent).toContain('à corriger');

    // L'erreur disparaît dès que le visiteur corrige le champ
    fill('#c-email', 'julie@entreprise.fr');
    await fixture.whenStable();
    expect(el.querySelector('#c-email')?.getAttribute('aria-invalid')).toBe('false');
  });

  it('explique la limite d’envois', async () => {
    const { fixture, el, submit, http } = await openForm();
    submit();
    http
      .expectOne('/api/contact')
      .flush({ error: 'too_many_requests' }, { status: 429, statusText: 'Too Many Requests' });
    await fixture.whenStable();
    expect(el.querySelector('#contact [role="alert"]')?.textContent).toContain(
      'plusieurs messages',
    );
  });
});

describe('Thème', () => {
  it('bascule entre clair et sombre et mémorise le choix', () => {
    const theme = TestBed.inject(Theme);
    theme.set('light');
    theme.toggle();
    expect(document.documentElement.dataset['theme']).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
    theme.toggle();
    expect(document.documentElement.dataset['theme']).toBe('light');
  });
});

describe('Contenu FR / EN', () => {
  it('déduit la langue de l’adresse', () => {
    expect(langFromUrl('/')).toBe('fr');
    expect(langFromUrl('/cv')).toBe('fr');
    expect(langFromUrl('/en')).toBe('en');
    expect(langFromUrl('/en/cv')).toBe('en');
    expect(langFromUrl('/en#contact')).toBe('en');
    expect(langFromUrl('/entreprise')).toBe('fr');
  });

  it('a la même structure dans les deux langues', () => {
    // Les dates françaises contiennent des espaces insécables : on les compare sans
    const shape = (c: Content) => JSON.parse(JSON.stringify(rawShape(c)).replace(/ /g, ' '));
    const rawShape = (c: Content) => ({
      sections: c.sections.map((s) => s.id),
      experiences: c.experiences.map((e) => [
        e.company.split(' ')[0],
        e.highlights.length,
        e.stack.length,
      ]),
      projects: c.projects.map((p) => [p.year, p.stack.length, p.partners.length]),
      skills: c.skills.map((s) => s.lines.map((l) => l.items.length)),
      education: c.education.map((e) => [e.period, e.logos.length]),
      languages: c.languages.length,
      associations: c.associations.map((a) => a.period),
      points: c.caseStudy.points.length,
    });
    expect(shape(EN)).toEqual(shape(FR));
  });

  it('applique la typographie française (espace insécable avant les deux-points)', () => {
    expect(FR.experiences[0].context).toContain('NSICA-IA :');
    expect(EN.experiences[0].context).toContain('platform: ');
    // Un nombre et son unité ne sont jamais séparés en fin de ligne
    expect(FR.experiences[1].highlights.join(' ')).toContain('85 %');
    expect(FR.experiences[1].highlights.join(' ')).toContain('1,2 s');
    expect(FR.skills[0].lines[0].items).toContain('LLM (Claude, GPT, Mistral, Gemini)');
  });

  it('pointe vers les vrais profils en ligne et le CV', () => {
    expect(FR.profile.linkedin).toBe('https://www.linkedin.com/in/malek-hassouna-7a3713247/');
    expect(FR.profile.github).toBe('https://github.com/MalekHassouna');
    // Chaque langue propose le CV rédigé dans cette langue
    expect(FR.profile.cv.file).toMatch(/^documents\/.+_FR\.pdf$/);
    expect(EN.profile.cv.file).toMatch(/^documents\/.+_EN\.pdf$/);
  });
  it('reconnaît chaque page et traite une adresse inconnue comme une 404', () => {
    expect(pageFromPath('/')).toBe('home');
    expect(pageFromPath('/en/')).toBe('home');
    expect(pageFromPath('/en/legal-notice')).toBe('legal');
    expect(pageFromPath('/mentions-legales')).toBe('legal');
    expect(pageFromPath('/inconnue')).toBe('notFound');
    expect(EN.legal.sections.length).toBe(FR.legal.sections.length);
  });
});
