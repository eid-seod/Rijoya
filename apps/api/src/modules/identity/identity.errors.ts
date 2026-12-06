export class IdentityError extends Error {
  constructor(
    public readonly code: "email_in_use" | "invalid_credentials" | "account_unavailable",
  ) {
    super(code);
    this.name = "IdentityError";
  }
}
