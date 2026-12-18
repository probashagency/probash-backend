import { Pool } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-serverless";
import config from "../config";
import * as schema from "./schema";

/**
 * Neon serverless driver over WebSockets (Node 22+ has a global WebSocket).
 * Unlike neon-http, this supports interactive transactions, which the
 * services use when they write to more than one table.
 * Use the *pooled* Neon connection string (host contains "-pooler").
 */
const pool = new Pool({ connectionString: config.databaseUrl });

pool.on("error", (error: Error) => {
  console.error("Unexpected database pool error:", error);
});

export const db = drizzle({ client: pool, schema });

export type Database = typeof db;
/** Either the db or a transaction, so repositories can join a caller's transaction. */
export type DbClient = Database | Parameters<Parameters<Database["transaction"]>[0]>[0];

export { pool };
