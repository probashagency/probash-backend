import { bigint, integer, jsonb, pgTable, serial, uuid, varchar } from "drizzle-orm/pg-core";
import { services } from "./services";
import { timestamps, type JsonValue } from "../../utils";
import { companies } from "../../companies";

export const packages = pgTable("packages", {
  packageId: serial("package_id").primaryKey(),
  serviceId: uuid("service_id")
    .notNull()
    .references(() => services.serviceId, { onUpdate: "cascade", onDelete: "cascade" }),
  badge: varchar("badge", { length: 255 }),
  name: varchar("name", { length: 255 }).notNull(),
  thumbnail: varchar("thumbnail", { length: 255 }).notNull(),
  minPrice: bigint("min_price", { mode: "number" }).notNull(),
  maxPrice: bigint("max_price", { mode: "number" }),
  currency: varchar("currency", { length: 255 }).notNull(),
  whatIncludes: varchar("what_includes", { length: 255 }).array().notNull(),
  deliveryDuration: varchar("delivery_duration", { length: 255 }).notNull(),
  revision: integer("revision"),
  bugSupport: varchar("bug_support", { length: 255 }),
  suitableFor: varchar("suitable_for", { length: 255 }).array(),
  projectDetails: jsonb("project_details").$type<JsonValue>(),
  additionalAddOns: jsonb("additional_add_ons").$type<JsonValue>(),
  sample: varchar("sample", { length: 255 }).notNull(),
  ...timestamps,
});
