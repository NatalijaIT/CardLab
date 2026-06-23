# CardLab

A web application for designing and creating custom greeting cards.

## Stack

- **Client** — React, Vite, TypeScript
- **Server** — Node.js, Express, TypeScript, Prisma
- **Database** — PostgreSQL (via Docker)

## Getting started

```bash
npm install
npm run dev        # runs client + server concurrently
```

Client runs at `http://localhost:5173`  
Server runs at `http://localhost:4000`

## Database setup

```bash
cd packages/server
npm run prisma:generate
npm run prisma:migrate
```

Requires Docker for PostgreSQL:

```bash
docker-compose up -d
```

## Project structure

```
packages/
├── client/         # React frontend
│   └── src/
│       ├── app/           # App shell
│       ├── pages/         # Page components (home, create)
│       └── shared/        # Reusable components
└── server/         # Express backend
    └── src/
        └── index.ts
```
