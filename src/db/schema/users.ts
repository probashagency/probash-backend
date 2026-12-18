import {
  bigint,
  boolean,
  integer,
  pgTable,
  serial,
  text,
  uuid,
  varchar,
  type AnyPgColumn,
} from "drizzle-orm/pg-core";
import { isActive, timestamps, ts } from "./common";

export const roles = pgTable("roles", {
  roleId: serial("role_id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull().unique(),
  description: text("description"),
  isActive: isActive(),
  ...timestamps,
});

export const users = pgTable("users", {
  userId: uuid("user_id").primaryKey().defaultRandom(),
  email: varchar("email", { length: 255 }).notNull(),
  password: varchar("password", { length: 255 }).notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  role: integer("role")
    .notNull()
    .references(() => roles.roleId, { onUpdate: "cascade", onDelete: "restrict" }),
  // The column is spelled "is_varified" in schema.sql; the code uses the correct spelling.
  isVerified: boolean("is_varified").default(false).notNull(),
  isActive: isActive(),
  lastLogin: ts("last_login"),
  ...timestamps,
});

export const designations = pgTable("designations", {
  designationId: serial("designation_id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  isActive: isActive(),
  ...timestamps,
});

export const departments = pgTable("departments", {
  departmentId: serial("department_id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  head: uuid("head").references((): AnyPgColumn => employees.employeeId, {
    onUpdate: "cascade",
    onDelete: "set null",
  }),
  description: text("description").notNull(),
  isActive: isActive(),
  ...timestamps,
});

export const employees = pgTable("employees", {
  employeeId: uuid("employee_id").primaryKey().defaultRandom(),
  user: uuid("user")
    .notNull()
    .unique()
    .references(() => users.userId, { onUpdate: "cascade", onDelete: "cascade" }),
  phone: bigint("phone", { mode: "number" }).notNull(),
  image: varchar("image", { length: 255 }),
  gender: varchar("gender", { length: 255, enum: ["male", "female", "others"] }),
  dateOfBirth: ts("date_of_birth"),
  address: text("address").notNull(),
  nid: bigint("nid", { mode: "number" }).notNull().unique(),
  isActive: isActive(),
  joiningDate: ts("joining_date").notNull(),
  designation: integer("designation").references(() => designations.designationId, {
    onUpdate: "cascade",
    onDelete: "set null",
  }),
  department: integer("department").references((): AnyPgColumn => departments.departmentId, {
    onUpdate: "cascade",
    onDelete: "set null",
  }),
  salary: integer("salary").notNull(),
  ...timestamps,
});

export type TRole = typeof roles.$inferSelect;
export type TUser = typeof users.$inferSelect;
export type TUserInsert = typeof users.$inferInsert;
export type TEmployee = typeof employees.$inferSelect;
