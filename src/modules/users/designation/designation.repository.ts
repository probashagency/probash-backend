import { and, asc, desc, eq, ilike, type SQL } from "drizzle-orm";
import { db } from "../../../db";
import { designations } from "../../../db/schema";
import { getOffset } from "../../../shared/utils/pagination";
import type { ListDesignationQuery } from "./designation.validation";

type DesignationInsert = typeof designations.$inferInsert;

const buildWhere = (query: ListDesignationQuery) => {
  const filters: SQL[] = [];
  if (query.search) filters.push(ilike(designations.name, `%${query.search}%`));
  if (query.isActive !== undefined) filters.push(eq(designations.isActive, query.isActive));
  return and(...filters);
};

export const designationRepository = {
  async findMany(query: ListDesignationQuery) {
    const where = buildWhere(query);
    const [rows, total] = await Promise.all([
      db
        .select()
        .from(designations)
        .where(where)
        .orderBy(query.sortOrder === "asc" ? asc(designations.createdAt) : desc(designations.createdAt))
        .limit(query.limit)
        .offset(getOffset(query)),
      db.$count(designations, where),
    ]);
    return { rows, total };
  },

  async findById(id: number) {
    const [row] = await db.select().from(designations).where(eq(designations.designationId, id)).limit(1);
    return row;
  },

  async create(data: DesignationInsert) {
    const [row] = await db.insert(designations).values(data).returning();
    return row!;
  },

  async update(id: number, data: Partial<DesignationInsert>) {
    const [row] = await db.update(designations).set(data).where(eq(designations.designationId, id)).returning();
    return row;
  },

  async remove(id: number) {
    const [row] = await db.delete(designations).where(eq(designations.designationId, id)).returning();
    return row;
  },
};
