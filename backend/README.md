# API du portfolio

API Node.js + TypeScript (Express) qui reçoit les messages du formulaire de contact du portfolio.

## Lancer en local

```bash
cd backend
npm install
cp .env.example .env   # puis adapter si besoin
npm run dev            # http://localhost:3000, redémarre à chaque modification
```

Vérification : http://localhost:3000/api/health répond `{"status":"ok"}`.

## Commandes

| Commande | Rôle |
|---|---|
| `npm run dev` | API en développement (rechargement automatique) |
| `npm test` | tests automatiques (Vitest + Supertest) |
| `npm run typecheck` | vérification du typage TypeScript |
| `npm run build` | compilation dans `dist/` |
| `npm start` | lance la version compilée |
| `npm run format` | mise en forme du code (Prettier) |

## Routes

| Méthode | Adresse | Rôle |
|---|---|---|
| GET | `/api/health` | l'API répond-elle ? |

## Organisation

```
src/
├── server.ts   démarrage et arrêt propre
├── app.ts      application Express : sécurité (Helmet, CORS), routes, erreurs
└── config.ts   variables d'environnement vérifiées au démarrage (Zod)
tests/          tests de l'API
```
