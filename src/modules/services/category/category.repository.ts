import { and, asc, desc, eq, ilike, type SQL } from "drizzle-orm";
import { db } from "../../../db";
import { serviceCategories } from "../../../db/schema";
import { getOffset } from "../../../shared/utils/pagination";
import type { ListCategoryQuery } from "./category.validation";

type CategoryInsert = typeof serviceCategories.$inferInsert;

const buildWhere = (query: ListCategoryQuery) => {
  const filters: SQL[] = [];
  if (query.search) filters.push(ilike(serviceCategories.name, `%${query.search}%`));
  if (query.isActive !== undefined) filters.push(eq(serviceCategories.isActive, query.isActive));
  return and(...filters);
};

export const categoryRepository = {
  async findMany(query: ListCategoryQuery) {
    const where = buildWhere(query);
    const [rows, total] = await Promise.all([
      db
        .select()
        .from(serviceCategories)
        .where(where)
        .orderBy(query.sortOrder === "asc" ? asc(serviceCategories.serviceCategoryId) : desc(serviceCategories.serviceCategoryId))
        .limit(query.limit)
        .offset(getOffset(query)),
      db.$count(serviceCategories, where),
    ]);
    return { rows, total };
  },

  async findById(id: number) {
    const [row] = await db.select().from(serviceCategories).where(eq(serviceCategories.serviceCategoryId, id)).limit(1);
    return row;
  },

  async create(data: CategoryInsert) {
    const [row] = await db.insert(serviceCategories).values(data).returning();
    return row!;
  },

  async update(id: number, data: Partial<CategoryInsert>) {
    const [row] = await db.update(serviceCategories).set(data).where(eq(serviceCategories.serviceCategoryId, id)).returning();
    return row;
  },

  async remove(id: number) {
    const [row] = await db.delete(serviceCategories).where(eq(serviceCategories.serviceCategoryId, id)).returning();
    return row;
  },
};
