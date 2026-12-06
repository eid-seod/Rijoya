# Migrations — Phase 4

Drizzle Kit owns PostgreSQL migrations for the API.

The migration history now contains:

- `system_metadata`: technical system metadata.
- `users`: identity records only.
- `user_roles`: role assignments only.

It does not contain vendors, hubs, products, inventory, carts, orders, payments, or business transactions.

```bash
pnpm --filter @rijoya/api db:generate
pnpm --filter @rijoya/api db:migrate
```
