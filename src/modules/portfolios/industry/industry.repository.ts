import { and, asc, desc, eq, ilike, type SQL } from "drizzle-orm";
import { db } from "../../../db";
import { industries } from "../../../db/schema";
import { getOffset } from "../../../shared/utils/pagination";
import type { ListIndustryQuery } from "./industry.validation";

type IndustryInsert = typeof industries.$inferInsert;

const buildWhere = (query: ListIndustryQuery) => {
  const filters: SQL[] = [];
  if (query.search) filters.push(ilike(industries.name, `%${query.search}%`));
  return and(...filters);
};

export const industryRepository = {
  async findMany(query: ListIndustryQuery) {
    const where = buildWhere(query);
    const [rows, total] = await Promise.all([
      db
        .select()
        .from(industries)
        .where(where)
        .orderBy(query.sortOrder === "asc" ? asc(industries.name) : desc(industries.name))
        .limit(query.limit)
        .offset(getOffset(query)),
      db.$count(industries, where),
    ]);
    return { rows, total };
  },

  async findById(id: number) {
    const [row] = await db.select().from(industries).where(eq(industries.industryId, id)).limit(1);
    return row;
  },

  async create(data: IndustryInsert) {
    const [row] = await db.insert(industries).values(data).returning();
    return row!;
  },

  async update(id: number, data: Partial<IndustryInsert>) {
    const [row] = await db.update(industries).set(data).where(eq(industries.industryId, id)).returning();
    return row;
  },

  async remove(id: number) {
    const [row] = await db.delete(industries).where(eq(industries.industryId, id)).returning();
    return row;
  },
};
