import { and, asc, desc, eq, ilike, or, type SQL } from "drizzle-orm";
import { db } from "../../../db";
import { authors } from "../../../db/schema";
import { getOffset } from "../../../shared/utils/pagination";
import type { ListAuthorQuery } from "./author.validation";

type AuthorInsert = typeof authors.$inferInsert;

const buildWhere = (query: ListAuthorQuery) => {
  const filters: SQL[] = [];
  if (query.search) filters.push(or(ilike(authors.name, `%${query.search}%`), ilike(authors.email, `%${query.search}%`))!);
  return and(...filters);
};

export const authorRepository = {
  async findMany(query: ListAuthorQuery) {
    const where = buildWhere(query);
    const [rows, total] = await Promise.all([
      db
        .select()
        .from(authors)
        .where(where)
        .orderBy(query.sortOrder === "asc" ? asc(authors.createdAt) : desc(authors.createdAt))
        .limit(query.limit)
        .offset(getOffset(query)),
      db.$count(authors, where),
    ]);
    return { rows, total };
  },

  async findById(id: number) {
    const [row] = await db.select().from(authors).where(eq(authors.authorId, id)).limit(1);
    return row;
  },

  async create(data: AuthorInsert) {
    const [row] = await db.insert(authors).values(data).returning();
    return row!;
  },

  async update(id: number, data: Partial<AuthorInsert>) {
    const [row] = await db.update(authors).set(data).where(eq(authors.authorId, id)).returning();
    return row;
  },

  async remove(id: number) {
    const [row] = await db.delete(authors).where(eq(authors.authorId, id)).returning();
    return row;
  },
};
