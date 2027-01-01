import { pgTable, serial, varchar } from "drizzle-orm/pg-core";
import { timestamps } from "../../utils";

export const authors = pgTable("authors", {
    authorId: serial("author_id").primaryKey(),
    name: varchar("name", { length: 255 }).notNull(),
    email: varchar("email", { length: 255 }),
    image: varchar("image", { length: 255 }),
    designation: varchar("designation", { length: 255 }),
    ...timestamps,
});