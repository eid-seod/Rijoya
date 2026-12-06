# Database — Phase 2

The local database is PostgreSQL 16 via Docker Compose.

```bash
cp .env.example .env
docker compose up -d postgres
pnpm --filter @rijoya/api db:check
```

The API loads `DATABASE_URL` from `.env` and verifies the connection with `SELECT 1`. This phase creates no business tables, migrations, authentication, hubs, vendors, products, or orders.
