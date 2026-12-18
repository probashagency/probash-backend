import { and, asc, desc, eq, ilike, type SQL } from "drizzle-orm";
import { db } from "../../../db";
import { packages } from "../../../db/schema";
import { getOffset } from "../../../shared/utils/pagination";
import type { ListPackageQuery } from "./package.schema";

type PackageInsert = typeof packages.$inferInsert;

const buildWhere = (query: ListPackageQuery) => {
  const filters: SQL[] = [];
  if (query.search) filters.push(ilike(packages.name, `%${query.search}%`));
  if (query.serviceId !== undefined) filters.push(eq(packages.serviceId, query.serviceId));
  if (query.company !== undefined) filters.push(eq(packages.company, query.company));
  return and(...filters);
};

export const packageRepository = {
  async findMany(query: ListPackageQuery) {
    const where = buildWhere(query);
    const [rows, total] = await Promise.all([
      db
        .select()
        .from(packages)
        .where(where)
        .orderBy(query.sortOrder === "asc" ? asc(packages.minPrice) : desc(packages.minPrice))
        .limit(query.limit)
        .offset(getOffset(query)),
      db.$count(packages, where),
    ]);
    return { rows, total };
  },

  async findById(id: number) {
    const [row] = await db.select().from(packages).where(eq(packages.packageId, id)).limit(1);
    return row;
  },

  async create(data: PackageInsert) {
    const [row] = await db.insert(packages).values(data).returning();
    return row!;
  },

  async update(id: number, data: Partial<PackageInsert>) {
    const [row] = await db.update(packages).set(data).where(eq(packages.packageId, id)).returning();
    return row;
  },

  async remove(id: number) {
    const [row] = await db.delete(packages).where(eq(packages.packageId, id)).returning();
    return row;
  },
};
