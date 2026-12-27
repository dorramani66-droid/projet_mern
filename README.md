# Club Étudiant

Application web pour gérer un club étudiant : événements, inscriptions, ateliers, avis et cartes de membre.

Projet du cours MERN Stack de Dr. Abdelweheb GUEDDES, École Polytechnique de Sousse.

## Liens

| Partie | Adresse |
|---|---|
| Site (Vercel) | https://projet-mern-five.vercel.app |
| API (Render) | https://club-etudiant-api.onrender.com |

L'API est sur l'offre gratuite de Render : elle s'endort après 15 minutes sans visite. Le premier chargement peut alors prendre environ 1 minute.

## Fonctionnalités

| Visiteur | Membre connecté | Admin |
|---|---|---|
| Voir et filtrer les événements | S'inscrire et se désinscrire | Créer, modifier et supprimer un événement |
| Voir le détail, les ateliers et les avis | Voir ses événements | Gérer les ateliers d'un événement |
| Créer un compte et se connecter | Donner, modifier et supprimer son avis | Voir les membres et changer leur rôle |
| Choisir le thème clair ou sombre | Modifier son téléphone et son mot de passe | Supprimer n'importe quel avis |

Un admin peut aussi faire tout ce que fait un membre.

## Technologies

- **Base de données :** MongoDB Atlas, Mongoose
- **Back-end :** Node.js, Express, bcryptjs, jsonwebtoken, cors, dotenv
- **Front-end :** React, Vite, React Router, Redux Toolkit, Axios, CSS simple

## Organisation du projet

```text
projet-mern/
├── backend/
│   └── src/
│       ├── config/        connexion à MongoDB
│       ├── controllers/   logique de chaque route
│       ├── middlewares/   protect et adminOnly
│       ├── models/        5 modèles Mongoose
│       ├── routes/        adresses de l'API
│       └── server.js      point d'entrée
└── frontend/
    ├── vercel.json        renvoie toutes les adresses vers index.html
    └── src/
        ├── components/    composants réutilisables
        ├── context/       thème clair ou sombre
        ├── layouts/       Navbar et Footer communs
        ├── pages/         une page par écran
        ├── redux/         store, session et notifications
        ├── services/      Axios et ses intercepteurs
        └── App.jsx        routes du site
```

## Les 5 modèles

| Modèle | Champs principaux | Relation |
|---|---|---|
| `User` | name, email, password (haché), role | |
| `CarteMembre` | numero, dateAdhesion, telephone | 1:1 avec `User` |
| `Evenement` | titre, description, date, lieu, capacite | N:N avec `User` par `participants`, et 1:N par `createur` |
| `Atelier` | titre, description, duree | 1:N : un événement a plusieurs ateliers |
| `Avis` | note, commentaire | 1:N avec `User` (auteur) et avec `Evenement` |

La relation N:N est un tableau d'identifiants, chargé ensuite avec `.populate()` :

```js
participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
```

## Installation en local

Il faut Node.js 22.12 ou plus récent et une base MongoDB Atlas.

```bash
git clone https://github.com/dorramani66-droid/projet_mern.git
cd projet_mern
```

**1. Back-end.** Copier `backend/.env.example` vers `backend/.env`, remplir les valeurs, puis :

```bash
cd backend
npm install
npm run dev
```

L'API répond sur http://localhost:5000.

**2. Front-end.** Copier `frontend/.env.example` vers `frontend/.env`, puis dans un deuxième terminal, depuis la racine du projet :

```bash
cd frontend
npm install
npm run dev
```

Le site s'ouvre sur http://localhost:5173.

**3. Premier admin.** Créer un compte sur le site, puis changer `role` de `user` à `admin` à la main dans MongoDB Atlas (collection `users`). Se déconnecter et se reconnecter.

## Variables d'environnement

| Fichier | Variable | Rôle |
|---|---|---|
| `backend/.env` | `PORT` | port de l'API en local (Render fournit le sien) |
| `backend/.env` | `MONGODB_URI` | adresse de la base Atlas |
| `backend/.env` | `JWT_SECRET` | clé qui signe les jetons |
| `backend/.env` | `CLIENT_URL` | adresse du site Vercel, autorisée par CORS |
| `frontend/.env` | `VITE_API_URL` | adresse de l'API, avec `/api` à la fin |

Les fichiers `.env` ne sont jamais envoyés sur Git.

## Routes de l'API

Accès **Connecté** : il faut l'en-tête `Authorization: Bearer <token>`.

| Méthode | Route | Accès | Action |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Créer un compte et sa carte |
| POST | `/api/auth/login` | Public | Se connecter |
| GET | `/api/users/profile` | Connecté | Voir son profil |
| PUT | `/api/users/update-password` | Connecté | Changer son mot de passe |
| GET | `/api/users` | Admin | Lister les membres |
| PUT | `/api/users/:id/role` | Admin | Changer un rôle |
| GET | `/api/cartes/me` | Connecté | Voir sa carte |
| PUT | `/api/cartes/me` | Connecté | Modifier son téléphone |
| GET | `/api/cartes` | Admin | Lister les cartes |
| GET | `/api/evenements` | Public | Lister les événements |
| GET | `/api/evenements/:id` | Public | Voir un événement |
| GET | `/api/evenements/mes-evenements` | Connecté | Voir ses événements |
| POST | `/api/evenements` | Admin | Créer un événement |
| PUT | `/api/evenements/:id` | Admin | Modifier un événement |
| DELETE | `/api/evenements/:id` | Admin | Supprimer un événement, ses ateliers et ses avis |
| POST | `/api/evenements/:id/inscription` | Connecté | S'inscrire |
| DELETE | `/api/evenements/:id/inscription` | Connecté | Se désinscrire |
| GET | `/api/ateliers?evenement=ID` | Public | Lister les ateliers d'un événement |
| GET | `/api/ateliers/:id` | Public | Voir un atelier |
| POST | `/api/ateliers` | Admin | Créer un atelier |
| PUT | `/api/ateliers/:id` | Admin | Modifier un atelier |
| DELETE | `/api/ateliers/:id` | Admin | Supprimer un atelier |
| GET | `/api/avis?evenement=ID` | Public | Lister les avis d'un événement |
| POST | `/api/avis` | Connecté et inscrit à l'événement | Donner un avis |
| PUT | `/api/avis/:id` | Auteur | Modifier son avis |
| DELETE | `/api/avis/:id` | Auteur ou admin | Supprimer un avis |

Codes utilisés : 200 succès, 201 créé, 400 données invalides, 401 non connecté, 403 accès refusé, 404 introuvable, 409 doublon, 500 erreur du serveur.

## Sécurité

- Mots de passe hachés avec bcrypt, jamais renvoyés par l'API.
- Jeton JWT valable 1 jour, vérifié par le middleware `protect`.
- À l'inscription, le rôle est toujours `user`, même si le client envoie `admin`.
- L'auteur d'un avis et le créateur d'un événement viennent du jeton, jamais du formulaire.
- CORS limité au site local et au site Vercel.

## Limites connues

- Si plusieurs membres s'inscrivent exactement en même temps, la capacité peut être dépassée : le code lit la place libre, puis enregistre en deux étapes.
- On peut encore s'inscrire à un événement déjà passé.
