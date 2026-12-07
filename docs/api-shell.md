# API Shell — Phase 6

The API now runs on NestJS with Fastify.

```bash
pnpm --filter @rijoya/api build
pnpm --filter @rijoya/api start
curl http://localhost:3000/health
```

Expected response:

```json
{"status":"ok","service":"rijoya-api"}
```

This phase intentionally does not register authentication, database modules, or business controllers.
