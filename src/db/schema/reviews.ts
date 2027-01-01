import {
  boolean,
  integer,
  jsonb,
  pgTable,
  varchar,
} from "drizzle-orm/pg-core";
import { timestamps, type JsonValue } from "./utils";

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
