# Livre d'or

## Présentation

Voici le dépôt d'un projet `Express`, `Sequelize`, `PostgreSQL` (pour les technos principales) permettant de mémoriser des messages dans une base de données.

## Installation

1. `npm install`
2. Créer une BDD
3. renseigner le `.env`
4. lancer le script `npm run db:create`
5. lancer le server de dev avec `npm run dev`

## Installation v2 (avec docker)

```sh
docker network create livre-d-or-network

docker build . -f Dockerfile.pg -t livre-d-or-db
docker build . -f Dockerfile.app -t livre-d-or-app

docker run -d -p 5433:5432 --network livre-d-or-network --name livre-d-or-db-container livre-d-or-db  
docker run -d -p 3000:3000 --network livre-d-or-network --name livre-d-or-app-container livre-d-or-app
```

direction : http://localhost:3000