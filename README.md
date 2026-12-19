# Portfolio de Benjeddou Israa

## Déploiement GitHub Pages

La version publiée utilise les données statiques du portefeuille. Le formulaire ouvre automatiquement l’application e-mail configurée.

Portfolio en français — React, TypeScript, Vite, API REST Flask et MySQL/SQLAlchemy. Exécution locale uniquement.

## Prérequis

- Node.js 20+ et npm
- Python 3.11+ (ou Docker pour lancer l’API)
- Docker Desktop avec Docker Compose

## Démarrage avec Docker (recommandé)

Depuis la racine du projet :

1. Copiez `backend\.env.example` vers `.env` à la racine (les valeurs fournies sont réservées au développement local).
2. Démarrez MySQL et l’API : `docker compose up --build -d`
3. Installez et démarrez l’interface : `npm install`, puis `npm run dev`
4. Ouvrez l’adresse locale affichée par Vite, généralement `http://localhost:5173`.

L’API est disponible sur `http://localhost:5000/api`; vérifiez son état via `/api/health`. Les messages sont conservés dans le volume local `portfolio_mysql`.

Pour arrêter les services : `docker compose down`. Pour supprimer aussi les données locales de contact : `docker compose down -v`.

## Variante : API Python sur l’hôte

Copiez `backend\.env.example` en `.env` à la racine, puis démarrez MySQL uniquement avec `docker compose up -d db`. Créez un environnement virtuel et installez les dépendances :

```powershell
python -m venv backend\.venv
backend\.venv\Scripts\python -m pip install -r backend\requirements.txt
backend\.venv\Scripts\python backend\app.py
```

Cette configuration utilise `127.0.0.1:3306` pour MySQL. Dans un terminal séparé, lancez `npm install` puis `npm run dev`.

## API

- `GET /api/health` — disponibilité API et connexion MySQL
- `GET /api/profile` — contenu des sections du portfolio lu depuis MySQL
- `POST /api/contact` — valide et enregistre `{ "name": "...", "email": "...", "message": "..." }`

Au premier démarrage, l’API crée les tables `portfolio_content` et `contact_messages`, puis initialise `portfolio_content` avec les informations fournies. Le contenu du portfolio est stocké en JSON dans MySQL ; les messages sont enregistrés séparément. Aucun message d’exemple n’est inséré. Aucun accès utilisateur ni panneau d’administration n’est inclus.

## Vérification

- Frontend : `npm run build`
- API : `python -m py_compile backend/app.py`
- Services : `docker compose up --build`, puis vérifiez `/api/health`, `/api/profile` et envoyez le formulaire depuis l’interface.

`backend/.env.example` ne contient que des valeurs fictives destinées au développement local. Ne réutilisez pas ces valeurs pour un déploiement.
