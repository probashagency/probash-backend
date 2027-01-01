import { and, asc, desc, eq, ilike, or, type SQL } from "drizzle-orm";
import { db } from "../../../db";
import { seoMetadata } from "../../../db/schema";
import { getOffset } from "../../../shared/utils/pagination";
import type { ListSeoQuery } from "./seo.validation";

type SeoInsert = typeof seoMetadata.$inferInsert;

const buildWhere = (query: ListSeoQuery) => {
  const filters: SQL[] = [];
  if (query.search) filters.push(or(ilike(seoMetadata.metaTitle, `%${query.search}%`), ilike(seoMetadata.pageKey, `%${query.search}%`))!);
  return and(...filters);
};

export const seoRepository = {
  async findMany(query: ListSeoQuery) {
    const where = buildWhere(query);
    const [rows, total] = await Promise.all([
      db
        .select()
        .from(seoMetadata)
        .where(where)
        .orderBy(query.sortOrder === "asc" ? asc(seoMetadata.createdAt) : desc(seoMetadata.createdAt))
        .limit(query.limit)
        .offset(getOffset(query)),
      db.$count(seoMetadata, where),
    ]);
    return { rows, total };
  },

  async findById(id: string) {
    const [row] = await db.select().from(seoMetadata).where(eq(seoMetadata.seoMetadataId, id)).limit(1);
    return row;
  },

  async findByPageKey(value: string) {
    const [row] = await db.select().from(seoMetadata).where(eq(seoMetadata.pageKey, value)).limit(1);
    return row;
  },

  async create(data: SeoInsert) {
    const [row] = await db.insert(seoMetadata).values(data).returning();
    return row!;
  },

  async update(id: string, data: Partial<SeoInsert>) {
    const [row] = await db.update(seoMetadata).set(data).where(eq(seoMetadata.seoMetadataId, id)).returning();
    return row;
  },

  async remove(id: string) {
    const [row] = await db.delete(seoMetadata).where(eq(seoMetadata.seoMetadataId, id)).returning();
    return row;
  },
};
