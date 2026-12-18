import {
  bigint,
  integer,
  pgTable,
  primaryKey,
  serial,
  text,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { isActive, timestamps, ts } from "./common";

export const countries = pgTable("countries", {
  countryId: serial("country_id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull().unique(),
  ...timestamps,
});

export const companies = pgTable("companies", {
  companyId: uuid("company_id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  isActive: isActive(),
  phone: bigint("phone", { mode: "number" }),
  country: integer("country")
    .notNull()
    .references(() => countries.countryId, { onUpdate: "cascade", onDelete: "restrict" }),
  email: varchar("email", { length: 255 }),
  whatsapp: bigint("whatsapp", { mode: "number" }),
  logo: varchar("logo", { length: 255 }).notNull(),
  ...timestamps,
});

export const clients = pgTable("clients", {
  clientId: uuid("client_id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  isActive: isActive(),
  phone: bigint("phone", { mode: "number" }),
  email: varchar("email", { length: 255 }),
  whatsapp: bigint("whatsapp", { mode: "number" }),
  ...timestamps,
});

export const companyClients = pgTable(
  "company_clients",
  {
    companyId: uuid("company_id")
      .notNull()
      .references(() => companies.companyId, { onUpdate: "cascade", onDelete: "cascade" }),
    clientId: uuid("client_id")
      .notNull()
      .references(() => clients.clientId, { onUpdate: "cascade", onDelete: "cascade" }),
    createdAt: ts("created_at").defaultNow().notNull(),
  },
  (t) => [primaryKey({ columns: [t.companyId, t.clientId] })],
);
