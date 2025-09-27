# Vue Analytics Dashboard

**Vue 3 + Vite** dashboard with **Node/Apollo GraphQL** backend and charting.

**Stack:** Vue 3 (Vite, TypeScript) + Express + Apollo Server + Chart.js + Docker + CI + basic tests.

## Features
- GraphQL API: KPIs, time-series metrics
- Vue dashboard: KPI cards + line chart
- Docker Compose
- CI: build + lint

## Quick Start (Docker)
```bash
cp server/.env.example server/.env
cp web/.env.example web/.env
docker compose up --build
# Web: http://localhost:5175
# API: http://localhost:4001/graphql
```

## Local Dev
### API
```bash
cd server
npm install
cp .env.example .env
npm run dev
```
### Web
```bash
cd web
npm install
cp .env.example .env
npm run dev -- --port 5175
```

