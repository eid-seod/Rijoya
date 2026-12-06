# Rijoya Marketplace

Rijoya is a hub-local, multi-vendor marketplace for Egypt.

## Phase 1 scaffold

This repository is being rebuilt from the ground up. The first phase only establishes the workspace structure and architectural boundaries. Business features are intentionally not implemented yet.

## Planned applications

- `apps/web`: storefront and dashboards.
- `apps/api`: backend API and domain modules.
- `packages/contracts`: shared API and event contracts.

## Architecture principles

- TypeScript-first.
- PostgreSQL as the production source of truth.
- Hub-scoped catalog, inventory, carts, and orders.
- Vendor data isolation enforced in backend services.
- REST/OpenAPI at the edge and events for asynchronous workflows.
- Small, independently verifiable implementation steps.

## Development

```bash
pnpm install
pnpm lint
pnpm test
pnpm typecheck
```
