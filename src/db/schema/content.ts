import {
  boolean,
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
import { seoMetadata, services } from "./services";

export const authors = pgTable("authors", {
  authorId: serial("author_id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }),
  image: varchar("image", { length: 255 }),
  designation: varchar("designation", { length: 255 }),
  ...timestamps,
});

export const blogs = pgTable("blogs", {
  blogId: uuid("blog_id").primaryKey().defaultRandom(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  content: text("content").notNull(),
  thumbnails: varchar("thumbnails", { length: 255 }).notNull(),
  isActive: isActive(),
  tags: varchar("tags", { length: 255 }).array(),
  seo: uuid("seo")
    .notNull()
    .references(() => seoMetadata.seoMetadataId, { onUpdate: "cascade", onDelete: "restrict" }),
  author: integer("author")
    .notNull()
    .references(() => authors.authorId, { onUpdate: "cascade", onDelete: "restrict" }),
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
    createdAt: ts("created_at").defaultNow().notNull(),
  },
  (t) => [primaryKey({ columns: [t.blogId, t.serviceId] })],
);

export const faqs = pgTable("faqs", {
  faqId: serial("faq_id").primaryKey(),
  question: varchar("question", { length: 255 }).notNull(),
  answer: text("answer").notNull(),
  category: varchar("category", { length: 255 }),
  relatedTo: uuid("related_to").references(() => services.serviceId, {
    onUpdate: "cascade",
    onDelete: "set null",
  }),
  ...timestamps,
});

// Column names follow the Google reviews import, so they stay camelCase in the DB.
export const reviews = pgTable("reviews", {
  reviewId: varchar("reviewId", { length: 255 }).primaryKey(),
  name: varchar("name", { length: 255 }),
  photoUrl: varchar("photorl", { length: 255 }),
  stars: integer("stars"),
  text: varchar("text", { length: 255 }),
  publishedAt: varchar("publishedAt:", { length: 255 }),
  reviewUrl: varchar("reviewUrl", { length: 255 }),
  reviewerUrl: varchar("reviewerUrl", { length: 255 }),
  reviewerNumberOfReviews: integer("reviewerNumberOfReviews"),
  isLocalGuide: boolean("isLocalGuide").default(false),
  likesCount: integer("likesCount").default(0).notNull(),
  ownerReply: jsonb("ownerReply").$type<JsonValue>(),
  imageUrls: varchar("imageUrls", { length: 255 }).array(),
  hidden: boolean("hidden").default(false).notNull(),
  ...timestamps,
});
