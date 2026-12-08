import { eq } from "drizzle-orm";
import { database } from "../../db.js";
import { userRoles, users } from "../../db/schema.js";
import { IdentityError } from "./identity.errors.js";
import { loginSchema, registerCustomerSchema, type LoginInput, type RegisterCustomerInput } from "./identity.schema.js";
import { hashPassword, verifyPassword } from "./password.js";

export type SafeUser = {
  id: string;
  email: string;
  phone: string | null;
  status: "active" | "suspended" | "pending";
  roles: string[];
};

async function getRoles(userId: string): Promise<string[]> {
  const rows = await database.select({ role: userRoles.role }).from(userRoles).where(eq(userRoles.userId, userId));
  return rows.map((row) => row.role);
}

async function safeUser(user: typeof users.$inferSelect): Promise<SafeUser> {
  return {
    id: user.id,
    email: user.email,
    phone: user.phone,
    status: user.status,
    roles: await getRoles(user.id),
  };
}

export async function registerCustomer(input: RegisterCustomerInput): Promise<SafeUser> {
  const data = registerCustomerSchema.parse(input);
  const passwordHash = await hashPassword(data.password);

  return database.transaction(async (tx) => {
    const existing = await tx.select({ id: users.id }).from(users).where(eq(users.email, data.email)).limit(1);
    if (existing.length > 0) {
      throw new IdentityError("email_in_use");
    }

    const inserted = await tx
      .insert(users)
      .values({ email: data.email, phone: data.phone ?? null, passwordHash, status: "active" })
      .returning();
    const user = inserted[0];
    if (!user) {
      throw new Error("User creation failed");
    }

    await tx.insert(userRoles).values({ userId: user.id, role: "customer" });
    return {
      id: user.id,
      email: user.email,
      phone: user.phone,
      status: user.status,
      roles: ["customer"],
    };
  });
}

export async function authenticate(input: LoginInput): Promise<SafeUser> {
  const data = loginSchema.parse(input);
  const result = await database.select().from(users).where(eq(users.email, data.email)).limit(1);
  const user = result[0];

  if (!user || !(await verifyPassword(user.passwordHash, data.password))) {
    throw new IdentityError("invalid_credentials");
  }
  if (user.status !== "active") {
    throw new IdentityError("account_unavailable");
  }

  return safeUser(user);
}
