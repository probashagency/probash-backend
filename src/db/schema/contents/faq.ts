import { pgTable, serial, text, uuid, varchar } from "drizzle-orm/pg-core";
import { services } from "./services/services";
import { timestamps } from "../utils";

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