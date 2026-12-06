import { migrate } from "drizzle-orm/node-postgres/migrator";
import { closeDb, database } from "./db.js";

try {
  await migrate(database, { migrationsFolder: "./drizzle" });
  console.log("Database migrations applied");
} finally {
  await closeDb();
}
