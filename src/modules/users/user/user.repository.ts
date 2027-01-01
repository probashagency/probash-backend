import { and, asc, desc, eq, ilike, or, sql, type SQL } from "drizzle-orm";
import { db } from "../../../db";
import { roles, users } from "../../../db/schema";
import { getOffset } from "../../../shared/utils/pagination";
import type { ListUserQuery } from "./user.validation";

type UserInsert = typeof users.$inferInsert;

/** Every column except password, plus the role. */
const publicColumns = {
  userId: users.userId,
  email: users.email,
  name: users.name,
  isVerified: users.isVerified,
  isActive: users.isActive,
  lastLogin: users.lastLogin,
  createdAt: users.createdAt,
  updatedAt: users.updatedAt,
  role: { roleId: roles.roleId, name: roles.name },
};

const buildWhere = (query: ListUserQuery) => {
  const filters: SQL[] = [];
  if (query.search) {
    filters.push(or(ilike(users.name, `%${query.search}%`), ilike(users.email, `%${query.search}%`))!);
  }
  if (query.role !== undefined) filters.push(eq(users.role, query.role));
  if (query.isActive !== undefined) filters.push(eq(users.isActive, query.isActive));
  if (query.isVerified !== undefined) filters.push(eq(users.isVerified, query.isVerified));
  return and(...filters);
};

export const userRepository = {
  async findMany(query: ListUserQuery) {
    const where = buildWhere(query);
    const [rows, total] = await Promise.all([
      db
        .select(publicColumns)
        .from(users)
        .innerJoin(roles, eq(users.role, roles.roleId))
        .where(where)
        .orderBy(query.sortOrder === "asc" ? asc(users.createdAt) : desc(users.createdAt))
        .limit(query.limit)
        .offset(getOffset(query)),
      db.$count(users, where),
    ]);
    return { rows, total };
  },

  async findById(userId: string) {
    const [row] = await db
      .select(publicColumns)
      .from(users)
      .innerJoin(roles, eq(users.role, roles.roleId))
      .where(eq(users.userId, userId))
      .limit(1);
    return row;
  },

  async emailExists(email: string, exceptUserId?: string) {
    const [row] = await db
      .select({ userId: users.userId })
      .from(users)
      .where(eq(sql`lower(${users.email})`, email.toLowerCase()))
      .limit(1);
    return !!row && row.userId !== exceptUserId;
  },

  async create(data: UserInsert) {
    const [row] = await db.insert(users).values(data).returning({ userId: users.userId });
    return row!;
  },

  async update(userId: string, data: Partial<UserInsert>) {
    const [row] = await db
      .update(users)
      .set(data)
      .where(eq(users.userId, userId))
      .returning({ userId: users.userId });
    return row;
  },

  async remove(userId: string) {
    const [row] = await db.delete(users).where(eq(users.userId, userId)).returning({ userId: users.userId });
    return row;
  },
};
