import { integer, pgTable, primaryKey, text, uuid, varchar } from "drizzle-orm/pg-core";
import { isActive, timestamps, ts } from "../../utils";
import { authors } from "./author";
import { seoMetadata } from "../seo";
import { services } from "../services/services";

export const blogs = pgTable("blogs", {
    blogId: uuid("blog_id").primaryKey().defaultRandom(),
    title: varchar("title", { length: 255 }).notNull(),
    slug: varchar("slug", { length: 255 }).notNull().unique(),
    content: text("content").notNull(),
    thumbnail: varchar("thumbnail", { length: 255 }).notNull(),
    isActive: isActive(),
    tags: varchar("tags", { length: 255 }).array(),
    seo: uuid("seo")
        .notNull()
        .references(() => seoMetadata.seoMetadataId, { onUpdate: "cascade", onDelete: "cascade" }),
    author: integer("author")
        .notNull()
        .references(() => authors.authorId, { onUpdate: "cascade" }),
    ...timestamps,
});

export const blogServices = pgTable(
    "blog_services",
    {
        blogId: uuid("blog_id")
            .notNull()
            .references(() => blogs.blogId, { onUpdate: "cascade", onDelete: "cascade" }),
        serviceId: uuid("service_id")
            .notNull()
            .references(() => services.serviceId, { onUpdate: "cascade", onDelete: "cascade" }),
    },
    (t) => [primaryKey({ columns: [t.blogId, t.serviceId] })],
);