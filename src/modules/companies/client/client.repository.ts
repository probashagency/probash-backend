import { and, asc, desc, eq, ilike, or, type SQL } from "drizzle-orm";
import { db } from "../../../db";
import { clients } from "../../../db/schema";
import { getOffset } from "../../../shared/utils/pagination";
import type { ListClientQuery } from "./client.validation";

type ClientInsert = typeof clients.$inferInsert;

const buildWhere = (query: ListClientQuery) => {
  const filters: SQL[] = [];
  if (query.search) filters.push(or(ilike(clients.name, `%${query.search}%`), ilike(clients.email, `%${query.search}%`))!);
  if (query.isActive !== undefined) filters.push(eq(clients.isActive, query.isActive));
  return and(...filters);
};

export const clientRepository = {
  async findMany(query: ListClientQuery) {
    const where = buildWhere(query);
    const [rows, total] = await Promise.all([
      db
        .select()
        .from(clients)
        .where(where)
        .orderBy(query.sortOrder === "asc" ? asc(clients.createdAt) : desc(clients.createdAt))
        .limit(query.limit)
        .offset(getOffset(query)),
      db.$count(clients, where),
    ]);
    return { rows, total };
  },

  async findById(id: string) {
    const [row] = await db.select().from(clients).where(eq(clients.clientId, id)).limit(1);
    return row;
  },

  async create(data: ClientInsert) {
    const [row] = await db.insert(clients).values(data).returning();
    return row!;
  },

  async update(id: string, data: Partial<ClientInsert>) {
    const [row] = await db.update(clients).set(data).where(eq(clients.clientId, id)).returning();
    return row;
  },

  async remove(id: string) {
    const [row] = await db.delete(clients).where(eq(clients.clientId, id)).returning();
    return row;
  },
};
