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
import { isActive, timestamps, ts, type JsonValue } from "./common";
import { companies } from "./companies";
import { departments } from "./users";

export const serviceCategories = pgTable("service_categories", {
  serviceCategoryId: serial("service_category_id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  label: text("label"),
  isActive: isActive(),
  ...timestamps,
});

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
    createdAt: ts("created_at").defaultNow().notNull(),
  },
  (t) => [primaryKey({ columns: [t.serviceId, t.departmentId] })],
);

export const seoMetadata = pgTable("seo_metadata", {
  seoMetadataId: uuid("seo_metadata_id").primaryKey().defaultRandom(),
  metaTitle: varchar("meta_title", { length: 255 }).notNull(),
  metaDescription: text("meta_description").notNull(),
  keywords: varchar("keywords", { length: 255 }).array(),
  ogImage: varchar("og_image", { length: 255 }),
  pageKey: varchar("page_key", { length: 255 }).unique(),
  ...timestamps,
});

export const serviceDetails = pgTable("service_details", {
  serviceDetailsId: serial("service_details_id").primaryKey(),
  serviceId: uuid("service_id")
    .notNull()
    .unique()
    .references(() => services.serviceId, { onUpdate: "cascade", onDelete: "cascade" }),
  seo: uuid("seo")
    .notNull()
    .references(() => seoMetadata.seoMetadataId, { onUpdate: "cascade", onDelete: "restrict" }),
  hero: jsonb("hero").$type<JsonValue>().notNull(),
  overview: jsonb("overview").$type<JsonValue>().notNull(),
  benefits: jsonb("benefits").$type<JsonValue>().notNull(),
  package: jsonb("package").$type<JsonValue>().notNull(),
  comparison: jsonb("comparison").$type<JsonValue>().notNull(),
  workingProcess: jsonb("working_process").$type<JsonValue>().notNull(),
  whyChoose: jsonb("why_choose").$type<JsonValue>().notNull(),
  ...timestamps,
});

export const packages = pgTable("packages", {
  packageId: serial("package_id").primaryKey(),
  serviceId: uuid("service_id")
    .notNull()
    .references(() => services.serviceId, { onUpdate: "cascade", onDelete: "cascade" }),
  badge: varchar("badge", { length: 255 }),
  name: varchar("name", { length: 255 }).notNull(),
  company: uuid("company")
    .notNull()
    .references(() => companies.companyId, { onUpdate: "cascade", onDelete: "restrict" }),
  thumbnail: varchar("thumbnail", { length: 255 }).notNull(),
  newColumn: bigint("new_column", { mode: "number" }).notNull(),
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
