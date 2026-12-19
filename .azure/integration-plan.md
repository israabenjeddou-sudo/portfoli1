# Intégration — Portfolio Benjeddou Israa

## Backend
- Dossier : `backend/`
- Commande : `docker compose up --build -d` (API Flask sur `http://localhost:5000`; MySQL `db:3306`)
- Mode Python local : `backend/.venv/Scripts/python backend/app.py` après installation de `backend/requirements.txt`; API port `5000`
- Vérification disponibilité : `GET /api/health`
- Construction : `docker compose build api`

## Frontend
- Dossier : racine (`src/`)
- Installation/dev/build : `npm install`; `npm run dev`; `npm run build`
- Base API : `src/api.ts` (`API_BASE`, valeur par défaut `/api`, proxy Vite vers `127.0.0.1:5000`)
- Client mock : aucun; les données de profil viennent de l’API. Jeu de données de profil dans `backend/app.py`.

## Routes API (inventaire)
- `GET /api/health` — statut API et base
- `GET /api/profile` — données des sections
- `POST /api/contact` — `{name,email,message}`; validation serveur puis insertion

## Données
- MySQL 8.4 via `docker-compose.yml`; SQLAlchemy / Flask-SQLAlchemy; table `contact_messages` créée par `db.create_all()` au démarrage.
- Connexion : `DATABASE_URL`; variables Docker : `MYSQL_DATABASE`, `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_ROOT_PASSWORD`; exemple local : `backend/.env.example`.
- Aucun seed de messages / aucune donnée de démonstration à insérer.

## Services
- Interface React + TypeScript + Vite — service requis.
- API REST Flask — service requis.
- MySQL — service requis; persistance des messages via volume Compose.
- Toutes les sections du portfolio sont servies par `GET /api/profile`.
