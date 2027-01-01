import { and, asc, desc, eq, ilike, type SQL } from "drizzle-orm";
import { db } from "../../../db";
import { roles } from "../../../db/schema";
import { getOffset } from "../../../shared/utils/pagination";
import type { ListRolesQuery } from "./role.validation";

type RoleInsert = typeof roles.$inferInsert;

export const roleRepository = {
  async findMany(query: ListRolesQuery) {
    const filters: SQL[] = [];
    if (query.search) filters.push(ilike(roles.name, `%${query.search}%`));
    if (query.isActive !== undefined) filters.push(eq(roles.isActive, query.isActive));
    const where = and(...filters);

    const [rows, total] = await Promise.all([
      db
        .select()
        .from(roles)
        .where(where)
        .orderBy(query.sortOrder === "asc" ? asc(roles.createdAt) : desc(roles.createdAt))
        .limit(query.limit)
        .offset(getOffset(query)),
      db.$count(roles, where),
    ]);
    return { rows, total };
  },

  async findById(roleId: number) {
    const [row] = await db.select().from(roles).where(eq(roles.roleId, roleId)).limit(1);
    return row;
  },

  async findByName(name: string) {
    const [row] = await db.select().from(roles).where(eq(roles.name, name)).limit(1);
    return row;
  },

  async create(data: RoleInsert) {
    const [row] = await db.insert(roles).values(data).returning();
    return row!;
  },

  async update(roleId: number, data: Partial<RoleInsert>) {
    const [row] = await db.update(roles).set(data).where(eq(roles.roleId, roleId)).returning();
    return row;
  },

  async remove(roleId: number) {
    const [row] = await db.delete(roles).where(eq(roles.roleId, roleId)).returning();
    return row;
  },
};
