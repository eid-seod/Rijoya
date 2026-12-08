# Auth API — Phase 7

Endpoints:

```text
POST /api/v1/auth/register
POST /api/v1/auth/login
GET  /api/v1/auth/me
```

The register and login endpoints validate input with Zod and return a short-lived JWT plus safe user data. Password hashes are never returned.

`GET /api/v1/auth/me` requires `Authorization: Bearer <accessToken>` and returns the verified JWT claims. It is a smoke-test protected route; it does not yet reload the user from PostgreSQL.

Set `JWT_SECRET` in production. Refresh tokens, logout revocation, email verification, rate limiting, and protected business routes are deferred to later phases.
