# Migrations — Phase 3

Drizzle Kit owns PostgreSQL migrations for the API.

The first migration creates only `system_metadata`, a technical table for system-level metadata. It does not represent a customer, vendor, hub, product, inventory item, order, payment, or business transaction.

```bash
pnpm --filter @rijoya/api db:generate
pnpm --filter @rijoya/api db:migrate
```
