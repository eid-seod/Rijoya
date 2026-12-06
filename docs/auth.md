# Authentication — Phase 5

This phase adds the identity core only:

- Zod input validation.
- Argon2id password hashing.
- Customer registration service.
- Password authentication service.
- Safe user return values that never include `password_hash`.
- Duplicate-email and invalid-credential domain errors.

HTTP controllers, sessions, JWTs, refresh tokens, email verification, password reset, and logout storage are intentionally deferred until the NestJS application shell is added.
