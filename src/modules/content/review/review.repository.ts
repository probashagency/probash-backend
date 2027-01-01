import { and, asc, desc, eq, gte, ilike, or, type SQL } from "drizzle-orm";
import { db } from "../../../db";
import { reviews } from "../../../db/schema";
import { getOffset } from "../../../shared/utils/pagination";
import type { ListReviewQuery } from "./review.validation";

type ReviewInsert = typeof reviews.$inferInsert;

const buildWhere = (query: ListReviewQuery) => {
  const filters: SQL[] = [];
  if (query.search) filters.push(or(ilike(reviews.name, `%${query.search}%`), ilike(reviews.text, `%${query.search}%`))!);
  if (query.hidden !== undefined) filters.push(eq(reviews.hidden, query.hidden));
  if (query.minStars !== undefined) filters.push(gte(reviews.stars, query.minStars));
  return and(...filters);
};

export const reviewRepository = {
  async findMany(query: ListReviewQuery) {
    const where = buildWhere(query);
    const [rows, total] = await Promise.all([
      db
        .select()
        .from(reviews)
        .where(where)
        .orderBy(query.sortOrder === "asc" ? asc(reviews.createdAt) : desc(reviews.createdAt))
        .limit(query.limit)
        .offset(getOffset(query)),
      db.$count(reviews, where),
    ]);
    return { rows, total };
  },

  async findById(id: string) {
    const [row] = await db.select().from(reviews).where(eq(reviews.reviewId, id)).limit(1);
    return row;
  },

  async create(data: ReviewInsert) {
    const [row] = await db.insert(reviews).values(data).returning();
    return row!;
  },

  async update(id: string, data: Partial<ReviewInsert>) {
    const [row] = await db.update(reviews).set(data).where(eq(reviews.reviewId, id)).returning();
    return row;
  },

  async remove(id: string) {
    const [row] = await db.delete(reviews).where(eq(reviews.reviewId, id)).returning();
    return row;
  },
};
