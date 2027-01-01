import { eq, sql } from "drizzle-orm";
import { db } from "../../../db";
import { roles, users } from "../../../db/schema";

const userWithRole = {
  userId: users.userId,
  email: users.email,
  password: users.password,
  name: users.name,
  isVerified: users.isVerified,
  isActive: users.isActive,
  lastLogin: users.lastLogin,
  createdAt: users.createdAt,
  updatedAt: users.updatedAt,
  role: {
    roleId: roles.roleId,
    name: roles.name,
    isActive: roles.isActive,
  },
};

export const authRepository = {
  async findByEmail(email: string) {
    const [row] = await db
      .select(userWithRole)
      .from(users)
      .innerJoin(roles, eq(users.role, roles.roleId))
      .where(eq(sql`lower(${users.email})`, email.toLowerCase()))
      .limit(1);
    return row;
  },

  async findById(userId: string) {
    const [row] = await db
      .select(userWithRole)
      .from(users)
      .innerJoin(roles, eq(users.role, roles.roleId))
      .where(eq(users.userId, userId))
      .limit(1);
    return row;
  },

  async touchLastLogin(userId: string) {
    await db.update(users).set({ lastLogin: new Date() }).where(eq(users.userId, userId));
  },

  async updatePassword(userId: string, passwordHash: string) {
    await db.update(users).set({ password: passwordHash }).where(eq(users.userId, userId));
  },
};

export type UserWithRole = NonNullable<Awaited<ReturnType<typeof authRepository.findById>>>;
