# API Shell — Phase 7

The API runs on NestJS with Fastify.

```bash
pnpm --filter @rijoya/api build
pnpm --filter @rijoya/api start
curl http://localhost:3000/health
```

Endpoints currently registered:

```text
GET  /health
POST /api/v1/auth/register
POST /api/v1/auth/login
```

Authentication endpoints require PostgreSQL for valid registration and login requests. Invalid payloads can be validated without database access.
