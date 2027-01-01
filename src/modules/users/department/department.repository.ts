import { and, asc, desc, eq, ilike, type SQL } from "drizzle-orm";
import { db } from "../../../db";
import { departments } from "../../../db/schema";
import { getOffset } from "../../../shared/utils/pagination";
import type { ListDepartmentQuery } from "./department.validation";

type DepartmentInsert = typeof departments.$inferInsert;

const buildWhere = (query: ListDepartmentQuery) => {
  const filters: SQL[] = [];
  if (query.search) filters.push(ilike(departments.name, `%${query.search}%`));
  if (query.isActive !== undefined) filters.push(eq(departments.isActive, query.isActive));
  return and(...filters);
};

export const departmentRepository = {
  async findMany(query: ListDepartmentQuery) {
    const where = buildWhere(query);
    const [rows, total] = await Promise.all([
      db
        .select()
        .from(departments)
        .where(where)
        .orderBy(query.sortOrder === "asc" ? asc(departments.createdAt) : desc(departments.createdAt))
        .limit(query.limit)
        .offset(getOffset(query)),
      db.$count(departments, where),
    ]);
    return { rows, total };
  },

  async findById(id: number) {
    const [row] = await db.select().from(departments).where(eq(departments.departmentId, id)).limit(1);
    return row;
  },

  async create(data: DepartmentInsert) {
    const [row] = await db.insert(departments).values(data).returning();
    return row!;
  },

  async update(id: number, data: Partial<DepartmentInsert>) {
    const [row] = await db.update(departments).set(data).where(eq(departments.departmentId, id)).returning();
    return row;
  },

  async remove(id: number) {
    const [row] = await db.delete(departments).where(eq(departments.departmentId, id)).returning();
    return row;
  },
};
