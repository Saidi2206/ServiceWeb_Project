# Traffic App — Plateforme de Gestion du Trafic Urbain

API GraphQL construite avec NestJS, TypeORM et MySQL.

## Stack Technique
- NestJS + Apollo GraphQL
- TypeORM + MySQL
- JWT Authentication
- Docker + Docker Compose

## Prérequis
- Node.js v18+
- Docker Desktop

## Installation sans Docker

```bash
npm install --legacy-peer-deps
```

Configurer la base de données dans `src/app.module.ts` puis :

```bash
npm run start:dev
```

## Installation avec Docker

```bash
docker-compose up --build
```

L'API sera disponible sur : http://localhost:3000/graphql

## Services

| Service | Description |
|---|---|
| Auth | Inscription, connexion, JWT |
| Vehicles | Gestion véhicules + GPS |
| Traffic | Zones + densité trafic |
| Incidents | Déclaration + suivi incidents |
| Notifications | Alertes utilisateurs |

## Requêtes GraphQL de test

### Auth
```graphql
mutation Register {
  register(input: {
    name: "Admin"
    email: "admin@test.com"
    password: "123456"
  }) {
    token
    user { id name email role }
  }
}

mutation Login {
  login(input: {
    email: "admin@test.com"
    password: "123456"
  }) {
    token
    user { id name email role }
  }
}
```

### Vehicles
```graphql
mutation CreateVehicle {
  createVehicle(input: {
    plate: "TU-123-AB"
    brand: "Toyota"
    model: "Corolla"
  }) {
    id plate brand model
  }
}

query GetVehicles {
  vehicles { id plate brand model active }
}

mutation AddGPS {
  addGpsPosition(input: {
    vehicleId: 1
    latitude: 36.8190
    longitude: 10.1658
  }) {
    id latitude longitude recordedAt
  }
}

query GetHistory {
  vehicleHistory(vehicleId: 1) {
    id latitude longitude recordedAt
  }
}
```

### Traffic
```graphql
mutation CreateZone {
  createZone(input: {
    name: "Centre Ville"
    latitude: 36.8190
    longitude: 10.1658
  }) {
    id name level density
  }
}

mutation UpdateDensity {
  updateDensity(input: { zoneId: 1 density: 75 }) {
    id name density level
  }
}

query CongestedZones {
  congestedZones { id name density level }
}
```

### Incidents
```graphql
mutation CreateIncident {
  createIncident(input: {
    title: "Accident Bourguiba"
    description: "Collision entre 2 voitures"
    type: ACCIDENT
    location: "Avenue Habib Bourguiba"
  }) {
    id title type status
  }
}

mutation UpdateStatus {
  updateIncidentStatus(input: { id: 1 status: IN_PROGRESS }) {
    id title status updatedAt
  }
}
```

### Notifications
```graphql
mutation CreateNotif {
  createNotification(input: {
    title: "Alerte Trafic"
    message: "Embouteillage détecté"
    userId: 1
  }) {
    id title isRead
  }
}

mutation MarkRead {
  markNotificationAsRead(id: 1) {
    id title isRead
  }
}
```