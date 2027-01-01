import { pgTable, serial, text, varchar } from "drizzle-orm/pg-core";
import { isActive, timestamps } from "../utils";

export const designations = pgTable("designations", {
  designationId: serial("designation_id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  isActive: isActive(),
  ...timestamps,
});