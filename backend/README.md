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
| GET | `/api/health` | l'API répond-elle, la base est-elle joignable ? |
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
├── server.ts   démarrage et arrêt propre
├── app.ts      application Express : sécurité (Helmet, CORS), routes, erreurs
├── config.ts   variables d'environnement vérifiées au démarrage (Zod)
├── db.ts       connexion à MongoDB (Mongoose)
└── contact/
    ├── contact.model.ts    forme d'un message, limites, suppression après 1 an (RGPD)
    ├── contact.schema.ts   validation des données reçues (Zod)
    ├── contact.service.ts  enregistrement puis notification
    └── contact.routes.ts   route POST /api/contact, limite d'envois, champ piège
└── mail/
    └── mailer.ts           e-mail de notification (Nodemailer)
scripts/send-test-email.ts  vérification de la configuration e-mail
tests/          tests de l'API
```
