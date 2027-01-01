import { boolean, timestamp } from "drizzle-orm/pg-core";

/** Any value that can be stored in a JSONB column. */
export type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | { [key: string]: JsonValue };

/** TIMESTAMP(0), matching schema.sql. */
export const ts = (name: string) => timestamp(name, { precision: 0, mode: "date" });

/** created_at / updated_at. updated_at is also kept fresh by the DB trigger. */
export const timestamps = {
  createdAt: ts("created_at").defaultNow().notNull(),
  updatedAt: ts("updated_at")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
};

export const isActive = () => boolean("is_active").default(true).notNull();
