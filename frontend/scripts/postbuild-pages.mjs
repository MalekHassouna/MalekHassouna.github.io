/**
 * Préparation du site pour GitHub Pages, après `ng build` :
 *
 * 1. 404.html : GitHub Pages l'affiche pour toute adresse inconnue ; c'est la version
 *    « navigateur » du site, qui affiche la page 404 dans la bonne langue.
 * 2. .nojekyll : publie les fichiers tels quels (sans traitement Jekyll).
 * 3. Politique de sécurité du contenu (CSP) dans chaque page : GitHub Pages ne permet pas
 *    d'envoyer des en-têtes HTTP, on la place donc dans une balise <meta>. Seuls les scripts
 *    du site et les scripts intégrés identifiés par leur empreinte SHA-256 peuvent s'exécuter ;
 *    le site ne peut contacter que lui-même et l'API.
 *
 * Usage : node scripts/postbuild-pages.mjs  (lancé par `npm run build:pages`)
 */
import { createHash } from 'node:crypto';
import { copyFileSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const DIST = new URL('../dist/frontend/browser/', import.meta.url).pathname;

/** Adresse de l'API : la même source que le site (src/app/i18n/content.ts) */
const content = readFileSync(new URL('../src/app/i18n/content.ts', import.meta.url), 'utf8');
const apiUrl = content.match(/export const API_URL = '(https:\/\/[^']+)'/)?.[1];
if (!apiUrl) throw new Error('API_URL introuvable (ou non HTTPS) dans src/app/i18n/content.ts');
const apiOrigin = new URL(apiUrl).origin;

// 1 et 2
copyFileSync(join(DIST, 'index.csr.html'), join(DIST, '404.html'));
writeFileSync(join(DIST, '.nojekyll'), '');

// 3
const sha256 = (text) => `'sha256-${createHash('sha256').update(text, 'utf8').digest('base64')}'`;

function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(path);
    return entry.name.endsWith('.html') ? [path] : [];
  });
}

let pages = 0;
for (const file of htmlFiles(DIST)) {
  let html = readFileSync(file, 'utf8');
  // Fichiers .html qui ne sont pas des pages (ex. fichier de vérification Google Search Console) :
  // laissés tels quels, Google doit retrouver leur contenu exact
  if (!/<html[\s>]/i.test(html)) continue;

  // Aucun gestionnaire d'événement dans le HTML (onclick=…) : la CSP les bloquerait
  if (/\son[a-z]+\s*=\s*["']/i.test(html)) {
    throw new Error(`${file} : gestionnaire d'événement intégré, incompatible avec la CSP`);
  }

  // Empreinte de chaque script intégré exécutable (les blocs JSON ne s'exécutent pas)
  const hashes = new Set();
  for (const [, attrs, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\bsrc\s*=/.test(attrs)) continue;
    if (/type\s*=\s*["']application\/(ld\+)?json["']/.test(attrs)) continue;
    hashes.add(sha256(code));
  }

  const csp = [
    "default-src 'self'",
    `script-src 'self' ${[...hashes].join(' ')}`.trim(),
    // Styles des composants Angular intégrés aux pages pré-rendues
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    `connect-src 'self' ${apiOrigin}`,
    "frame-src 'self'", // aperçu du CV (PDF du site)
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    'upgrade-insecure-requests',
  ].join('; ');

  const meta = `<meta http-equiv="Content-Security-Policy" content="${csp}">`;
  if (!/<meta charset="utf-8">/i.test(html)) throw new Error(`${file} : balise charset absente`);
  // Juste après le charset : avant tout script, pour qu'elle s'applique à toute la page
  html = html.replace(/<meta charset="utf-8">/i, (charset) => `${charset}${meta}`);
  writeFileSync(file, html);
  pages++;
}

console.log(
  `GitHub Pages : 404.html, .nojekyll et CSP ajoutée à ${pages} pages (API : ${apiOrigin})`,
);
