import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import config from "../config";

const pool = new Pool({
  connectionString: config.connection_string,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
});

pool.on("error", (error) => {
  console.error("Unexpected database pool error:", error);
});

export const db = drizzle({ client: pool });

export { pool };
