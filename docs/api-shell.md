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
GET  /api/v1/auth/me
```

Registration and login require PostgreSQL for valid requests. The `me` endpoint requires a valid JWT in the `Authorization` header and currently returns its verified claims without a database lookup.
