import {
  boolean,
  integer,
  pgTable,
  uuid,
  varchar,
  type AnyPgColumn,
} from "drizzle-orm/pg-core";
import { isActive, timestamps, ts } from "../utils";
import { roles } from "./roles";

export const users = pgTable("users", {
  userId: uuid("user_id").primaryKey().defaultRandom(),
  email: varchar("email", { length: 255 }).notNull(),
  password: varchar("password", { length: 255 }).notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  role: integer("role")
    .notNull()
    .references(() => roles.roleId, { onUpdate: "cascade", onDelete: "restrict" }),
  isVerified: boolean("is_varified").default(false).notNull(),
  isActive: isActive(),
  lastLogin: ts("last_login"),
  ...timestamps,
});

export type TUser = typeof users.$inferSelect;
export type TUserInsert = typeof users.$inferInsert;
