# Auth API — Phase 7

Endpoints:

```text
POST /api/v1/auth/register
POST /api/v1/auth/login
```

Both endpoints validate input with Zod and return a short-lived JWT plus safe user data. Password hashes are never returned.

Set `JWT_SECRET` in production. Refresh tokens, logout revocation, email verification, rate limiting, and protected business routes are deferred to later phases.
