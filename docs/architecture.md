# Architecture Notes — Phase 1

## Domain boundaries

- Identity: users, roles, sessions.
- Vendors: vendor onboarding and vendor membership.
- Hubs: areas, delivery coverage, local context.
- Catalog: products and categories.
- Inventory: stock per vendor product and hub.
- Orders: parent orders and vendor orders.
- Finance: commissions, ledger, and payouts.

## Current decision

Only repository structure is created in this phase. No database, authentication, product, or checkout logic is included yet.

## First implementation sequence

1. Workspace and toolchain.
2. PostgreSQL connection and migrations.
3. Identity and roles.
4. Hubs and areas.
5. Vendors.
6. Catalog and hub inventory.
7. Hub-scoped cart and checkout.
