import { pgTable, text, uuid, varchar } from "drizzle-orm/pg-core";
import { timestamps } from "../utils";

export const seoMetadata = pgTable("seo_metadata", {
    seoMetadataId: uuid("seo_metadata_id").primaryKey().defaultRandom(),
    metaTitle: varchar("meta_title", { length: 255 }).notNull(),
    metaDescription: text("meta_description").notNull(),
    keywords: varchar("keywords", { length: 255 }).array(),
    ogImage: varchar("og_image", { length: 255 }),
    pageKey: varchar("page_key", { length: 255 }).unique(),
    ...timestamps,
});