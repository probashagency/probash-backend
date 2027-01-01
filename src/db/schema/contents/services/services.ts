import {
  bigint,
  integer,
  jsonb,
  pgTable,
  primaryKey,
  serial,
  text,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { isActive, timestamps } from "../../utils";
import { departments } from "../../user/department";
import { serviceCategories } from "./service-category";


export const services = pgTable("services", {
  serviceId: uuid("service_id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  category: integer("category").references(() => serviceCategories.serviceCategoryId, {
    onUpdate: "cascade",
    onDelete: "set null",
  }),
  isActive: isActive(),
  tagline: varchar("tagline", { length: 255 }),
  icon: varchar("icon", { length: 255 }),
  whatsapp: bigint("whatsapp", { mode: "number" }),
  logo: varchar("logo", { length: 255 }).notNull(),
  ...timestamps,
});

export const serviceDepartments = pgTable(
  "service_departments",
  {
    serviceId: uuid("service_id")
      .notNull()
      .references(() => services.serviceId, { onUpdate: "cascade", onDelete: "cascade" }),
    departmentId: integer("department_id")
      .notNull()
      .references(() => departments.departmentId, { onUpdate: "cascade", onDelete: "cascade" }),
  },
  (t) => [primaryKey({ columns: [t.serviceId, t.departmentId] })],
);