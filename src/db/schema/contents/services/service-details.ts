import { jsonb, pgTable, serial, uuid } from "drizzle-orm/pg-core";
import { services } from "./services";
import { seoMetadata } from "../seo";
import { timestamps, type JsonValue } from "../../utils";

export const serviceDetails = pgTable("service_details", {
  serviceDetailsId: serial("service_details_id").primaryKey(),
  serviceId: uuid("service_id")
    .notNull()
    .unique()
    .references(() => services.serviceId, { onUpdate: "cascade", onDelete: "cascade" }),
  seo: uuid("seo")
    .notNull()
    .references(() => seoMetadata.seoMetadataId, { onUpdate: "cascade", onDelete: "cascade" }),
  hero: jsonb("hero").$type<JsonValue>().notNull(),
  overview: jsonb("overview").$type<JsonValue>().notNull(),
  benefits: jsonb("benefits").$type<JsonValue>().notNull(),
  package: jsonb("package").$type<JsonValue>().notNull(),
  comparison: jsonb("comparison").$type<JsonValue>().notNull(),
  workingProcess: jsonb("working_process").$type<JsonValue>().notNull(),
  whyChoose: jsonb("why_choose").$type<JsonValue>().notNull(),
  ...timestamps,
});