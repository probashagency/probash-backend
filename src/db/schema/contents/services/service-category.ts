import { pgTable, serial, text, varchar } from "drizzle-orm/pg-core";
import { isActive } from "../../utils";

export const serviceCategories = pgTable("service_categories", {
  serviceCategoryId: serial("service_category_id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  label: text("label"),
  isActive: isActive()
});