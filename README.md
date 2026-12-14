# MERN sur Azure — Checkpoint Déploiement (GoMyCode)

Application **MERN** (MongoDB, Express, React, Node) de gestion d'utilisateurs (CRUD), conçue pour être déployée en une seule **Azure Web App** : le serveur Express sert à la fois l'API REST et le build React.

## Démo en ligne

> URL Azure : _(à compléter après le déploiement)_

## Structure

```
server.js            # Serveur Express : API + service du build React
models/User.js       # Modèle Mongoose
client/              # Frontend React (Vite)
  src/App.jsx
package.json         # Scripts backend + build du client
```

## API

| Méthode | Route             | Description                     |
| ------- | ----------------- | ------------------------------- |
| GET     | `/api/users`      | Liste tous les utilisateurs     |
| POST    | `/api/users`      | Ajoute un utilisateur           |
| PUT     | `/api/users/:id`  | Modifie un utilisateur          |
| DELETE  | `/api/users/:id`  | Supprime un utilisateur         |

## Lancer en local

```bash
# 1. Backend
npm install
cp .env.example .env     # puis renseigner MONGO_URI (MongoDB Atlas)

# 2. Frontend (build servi par Express)
npm run build

# 3. Démarrer
npm start                # http://localhost:5000
```

En développement, on peut aussi lancer le front en direct : `cd client && npm run dev` (proxy `/api` vers le port 5000).

## Déploiement sur Microsoft Azure

1. **MongoDB Atlas** : créer un cluster gratuit M0, un utilisateur de base, autoriser l'accès réseau (`0.0.0.0/0`), copier la *connection string*.
2. **Azure Web App** : créer une ressource *Web App* (runtime **Node 18 LTS**, Linux).
3. **Deployment Center** : connecter ce dépôt GitHub (branche `main`) pour le déploiement continu.
4. **Configuration → Application settings** : ajouter la variable `MONGO_URI` avec la chaîne de connexion Atlas. (`PORT` est fourni automatiquement par Azure.)
5. Azure construit (`npm install` + `npm run build`) et démarre (`npm start`) automatiquement à chaque push.

## Pile technique

- **MongoDB** (Atlas) + **Mongoose**
- **Express** / **Node.js**
- **React** (Vite)
