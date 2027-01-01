import { pgTable, serial, text, uuid, varchar, type AnyPgColumn } from "drizzle-orm/pg-core";
import { employees } from "./employee";
import { isActive, timestamps } from "../utils";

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