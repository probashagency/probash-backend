import { and, asc, desc, eq, ilike, type SQL } from "drizzle-orm";
import { db } from "../../../db";
import { faqs } from "../../../db/schema";
import { getOffset } from "../../../shared/utils/pagination";
import type { ListFaqQuery } from "./faq.validation";

type FaqInsert = typeof faqs.$inferInsert;

const buildWhere = (query: ListFaqQuery) => {
  const filters: SQL[] = [];
  if (query.search) filters.push(ilike(faqs.question, `%${query.search}%`));
  if (query.category !== undefined) filters.push(eq(faqs.category, query.category));
  if (query.relatedTo !== undefined) filters.push(eq(faqs.relatedTo, query.relatedTo));
  return and(...filters);
};

export const faqRepository = {
  async findMany(query: ListFaqQuery) {
    const where = buildWhere(query);
    const [rows, total] = await Promise.all([
      db
        .select()
        .from(faqs)
        .where(where)
        .orderBy(query.sortOrder === "asc" ? asc(faqs.createdAt) : desc(faqs.createdAt))
        .limit(query.limit)
        .offset(getOffset(query)),
      db.$count(faqs, where),
    ]);
    return { rows, total };
  },

  async findById(id: number) {
    const [row] = await db.select().from(faqs).where(eq(faqs.faqId, id)).limit(1);
    return row;
  },

  async create(data: FaqInsert) {
    const [row] = await db.insert(faqs).values(data).returning();
    return row!;
  },

  async update(id: number, data: Partial<FaqInsert>) {
    const [row] = await db.update(faqs).set(data).where(eq(faqs.faqId, id)).returning();
    return row;
  },

  async remove(id: number) {
    const [row] = await db.delete(faqs).where(eq(faqs.faqId, id)).returning();
    return row;
  },
};
