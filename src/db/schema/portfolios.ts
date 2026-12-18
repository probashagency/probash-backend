import { integer, pgTable, primaryKey, serial, uuid, varchar } from "drizzle-orm/pg-core";
import { timestamps, ts } from "./common";
import { companies } from "./companies";
import { services } from "./services";

export const industries = pgTable("industries", {
  industryId: serial("industries_id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull().unique(),
  icon: varchar("icon", { length: 255 }).notNull(),
  ...timestamps,
});

export const portfolios = pgTable("portfolios", {
  portfolioId: serial("portfolio_id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  company: uuid("company")
    .notNull()
    .references(() => companies.companyId, { onUpdate: "cascade", onDelete: "cascade" }),
  thumbnail: varchar("thumbnail", { length: 255 }).notNull(),
  serviceId: uuid("service_id")
    .notNull()
    .references(() => services.serviceId, { onUpdate: "cascade", onDelete: "restrict" }),
  industryId: integer("industry_id")
    .notNull()
    .references(() => industries.industryId, { onUpdate: "cascade", onDelete: "restrict" }),
  ...timestamps,
});

export const products = pgTable("products", {
  productId: serial("products_id").primaryKey(),
  portfolioId: integer("portfolio_id").references(() => portfolios.portfolioId, {
    onUpdate: "cascade",
    onDelete: "set null",
  }),
  name: varchar("name", { length: 255 }).notNull(),
  thumbnail: varchar("thumbnail", { length: 255 }).notNull(),
  ...timestamps,
});

export const productCompanies = pgTable(
  "product_companies",
  {
    productId: integer("product_id")
      .notNull()
      .references(() => products.productId, { onUpdate: "cascade", onDelete: "cascade" }),
    companyId: uuid("company_id")
      .notNull()
      .references(() => companies.companyId, { onUpdate: "cascade", onDelete: "cascade" }),
    createdAt: ts("created_at").defaultNow().notNull(),
  },
  (t) => [primaryKey({ columns: [t.productId, t.companyId] })],
);
