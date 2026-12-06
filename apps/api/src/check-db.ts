import { closeDb, db } from "./db.js";

try {
  const result = await db.query<{ ok: number }>("SELECT 1 AS ok");
  if (result.rows[0]?.ok !== 1) {
    throw new Error("Unexpected database health result");
  }
  console.log("Database connection OK: SELECT 1");
} finally {
  await closeDb();
}
