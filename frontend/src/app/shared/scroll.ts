/** Hauteur de la barre de navigation collante, lue dans la variable CSS --nav-h */
export function navHeight(): number {
  return parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 68;
}

/**
 * Fait défiler jusqu'à une section de l'accueil et y place le focus clavier
 * (sur son titre), pour que la tabulation reprenne au bon endroit.
 * Complète routerLink + fragment : le routeur ignore un clic vers l'ancre déjà dans l'URL.
 */
export function goToSection(id: string): void {
  const section = document.getElementById(id);
  if (!section) return;
  section.scrollIntoView();
  const target = section.querySelector<HTMLElement>('h2') ?? section;
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
}
