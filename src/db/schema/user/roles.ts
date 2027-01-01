import { pgTable, serial, text, varchar } from "drizzle-orm/pg-core";
import { isActive, timestamps } from "../utils";

export const roles = pgTable("roles", {
  roleId: serial("role_id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull().unique(),
  description: text("description"),
  isActive: isActive(),
  ...timestamps,
});

export type TRole = typeof roles.$inferSelect;