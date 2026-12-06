# Identity — Phase 4

This phase adds only the identity data model:

- `users`: account identity and password hash storage.
- `user_roles`: many-to-many role assignments.
- PostgreSQL enums for user status and roles.

Authentication flows, password hashing, sessions, tokens, vendor profiles, hubs, products, and orders are intentionally not implemented yet.
