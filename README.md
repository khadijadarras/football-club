# Football Club API

Projet de gestion d'un club de football avec 3 microservices Express.js.

## Technologies
- Node.js
- Express.js
- JWT
- Bcrypt

## Services

### 1. Auth Service
Port: 3001
- POST /register
- POST /login

### 2. Equipe Service
Port: 3002
- GET /joueurs
- POST /joueurs
- PUT /joueurs/:id
- DELETE /joueurs/:id

### 3. Paiement Service
Port: 3003
- GET /paiements/mes-paiements
- POST /paiements
- PUT /paiements/:id/payer

## Lancement du projet

Ouvrir 3 terminaux :

Terminal 1:
cd auth-service
node server.js

Terminal 2:
cd equipe-service
node server.js

Terminal 3:
cd paiement-service
node server.js

## Sécurité
Authentification avec JWT et gestion des rôles admin/joueur.

## Auteur
Projet réalisé dans le cadre de la formation Développement Digital.