# API du portfolio

API Node.js + TypeScript (Express) qui reçoit les messages du formulaire de contact du portfolio.

## Lancer en local

```bash
docker compose up -d   # à la racine du projet : lance MongoDB (port 27017, local uniquement)
cd backend
npm install
cp .env.example .env   # puis adapter si besoin
npm run dev            # http://localhost:3000, redémarre à chaque modification
```

Vérification : http://localhost:3000/api/health répond `{"status":"ok","database":"up"}`.

Arrêter MongoDB : `docker compose stop` (les messages sont conservés dans le volume `mongo-data`).

## Commandes

| Commande | Rôle |
|---|---|
| `npm run dev` | API en développement (redémarre à chaque modification du code ou du `.env`) |
| `npm test` | tests automatiques (Vitest + Supertest) |
| `npm run typecheck` | vérification du typage TypeScript |
| `npm run build` | compilation dans `dist/` |
| `npm start` | lance la version compilée |
| `npm run format` | mise en forme du code (Prettier) |
| `npm run mail:test` | envoie un e-mail de test pour vérifier la configuration SMTP |

## Notification par e-mail

Chaque nouveau message déclenche un e-mail (Gmail via SMTP) ; « Répondre » s'adresse directement au visiteur.
Dans `.env` : `SMTP_USER` (adresse Gmail) et `SMTP_PASS` (**mot de passe d'application** Google, jamais le mot de passe du compte).
Sans ces deux valeurs, en développement, l'API affiche simplement une ligne dans la console ; en production, elle refuse de démarrer.

Sécurité : contenu du visiteur échappé dans l'e-mail (pas d'injection HTML), sujet et noms sur une ligne (pas d'injection d'en-têtes), connexion TLS 1.2 minimum, délais courts.

## Routes

| Méthode | Adresse | Rôle |
|---|---|---|
| GET | `/api/health` | surveillance : `200` si l'API répond (`database: disabled` sans base ; avec une base, `503` si elle ne répond pas) |
| POST | `/api/contact` | reçoit un message du formulaire de contact |

### `POST /api/contact`

Corps JSON : `name`, `email`, `message` (obligatoires), `company` (facultatif), `lang` (`fr` ou `en`).

| Réponse | Cas |
|---|---|
| `201 { "status": "sent" }` | message enregistré |
| `400 { "error": "validation_error", "fields": { "email": "invalid" } }` | champ `required`, `invalid`, `too_short` ou `too_long` |
| `429 { "error": "too_many_requests" }` | plus de 5 envois en une heure (réglable : `CONTACT_MAX_PER_HOUR`) |
| `503 { "error": "unavailable" }` | base injoignable : le site propose d'écrire directement par e-mail |

Anti-spam : un champ piège invisible (`website`) ; s'il est rempli, l'API répond « envoyé » mais n'enregistre rien.

## Organisation

```
src/
├── index.ts        point d'entrée Vercel (fonction serverless, exporte l'application)
├── server.ts       point d'entrée serveur classique : local (`npm run dev`) et Docker
├── create-app.ts   application Express : sécurité (Helmet, CORS), routes, erreurs
├── services.ts     assemblage des vraies dépendances (MongoDB, e-mail)
├── config.ts       variables d'environnement vérifiées au démarrage (Zod)
├── db.ts           connexion MongoDB unique et réutilisée, ping de santé
├── contact/
│   ├── contact.model.ts    forme d'un message, limites, suppression après 1 an (RGPD)
│   ├── contact.schema.ts   validation des données reçues (Zod)
│   ├── contact.service.ts  enregistrement puis notification
│   └── contact.routes.ts   route POST /api/contact, limite d'envois, champ piège
└── mail/
    └── mailer.ts           e-mail de notification (Nodemailer)
scripts/send-test-email.ts  vérification de la configuration e-mail
tests/                      tests de l'API (sans vraie base : doublures)
```

## Déploiement (Vercel)

- Projet Vercel avec **Root Directory = `backend`** ; Vercel détecte Express via `src/index.ts`.
- `vercel.json` : fonction en région **Paris (`cdg1`)**, durée maximale 20 s, et la construction lance
  `npm run typecheck && npm test` : une version qui ne passe pas les tests n'est jamais mise en ligne.
- Variables d'environnement à définir dans Vercel (jamais dans le code) : `NODE_ENV=production`,
  `CORS_ORIGINS=https://malekhassouna.github.io`, `TRUST_PROXY=1`, `SMTP_USER`, `SMTP_PASS`,
  `MAIL_FROM`, `MAIL_TO`. En production, l'API refuse de démarrer si l'e-mail n'est pas configuré
  ou si une origine autorisée n'est pas en HTTPS.
- **Sans base de données en production** (choix de minimisation des données) : le message est
  transmis par e-mail ; si l'envoi échoue, l'API répond `503` et le site propose l'adresse directe.
  Pour ajouter une base plus tard (ex. MongoDB Atlas), il suffit de définir `MONGODB_URI`.
