import { and, asc, desc, eq, ilike, type SQL } from "drizzle-orm";
import { db, type DbClient } from "../../../db";
import { companies, companyClients, countries } from "../../../db/schema";
import { getOffset } from "../../../shared/utils/pagination";
import type { ListCompanyQuery } from "./company.validation";

type CompanyInsert = typeof companies.$inferInsert;

const buildWhere = (query: ListCompanyQuery) => {
  const filters: SQL[] = [];
  if (query.search) filters.push(ilike(companies.name, `%${query.search}%`));
  if (query.country !== undefined) filters.push(eq(companies.country, query.country));
  if (query.isActive !== undefined) filters.push(eq(companies.isActive, query.isActive));
  return and(...filters);
};

export const companyRepository = {
  async findMany(query: ListCompanyQuery) {
    const where = buildWhere(query);
    const [rows, total] = await Promise.all([
      db
        .select({
          company: companies,
          country: { countryId: countries.countryId, name: countries.name },
        })
        .from(companies)
        .innerJoin(countries, eq(companies.country, countries.countryId))
        .where(where)
        .orderBy(query.sortOrder === "asc" ? asc(companies.createdAt) : desc(companies.createdAt))
        .limit(query.limit)
        .offset(getOffset(query)),
      db.$count(companies, where),
    ]);
    return { rows: rows.map(({ company, country }) => ({ ...company, country })), total };
  },

  async findById(companyId: string) {
    const row = await db.query.companies.findFirst({
      where: eq(companies.companyId, companyId),
      with: {
        country: true,
        clients: { with: { client: true } },
      },
    });
    if (!row) return undefined;
    return { ...row, clients: row.clients.map((link) => link.client) };
  },

  async create(data: CompanyInsert, tx: DbClient = db) {
    const [row] = await tx.insert(companies).values(data).returning();
    return row!;
  },

  async update(companyId: string, data: Partial<CompanyInsert>, tx: DbClient = db) {
    if (Object.keys(data).length === 0) {
      const [row] = await tx.select().from(companies).where(eq(companies.companyId, companyId));
      return row;
    }
    const [row] = await tx.update(companies).set(data).where(eq(companies.companyId, companyId)).returning();
    return row;
  },

  async replaceClients(companyId: string, clientIds: string[], tx: DbClient = db) {
    await tx.delete(companyClients).where(eq(companyClients.companyId, companyId));
    if (clientIds.length) {
      await tx.insert(companyClients).values([...new Set(clientIds)].map((clientId) => ({ companyId, clientId })));
    }
  },

  async remove(companyId: string) {
    const [row] = await db.delete(companies).where(eq(companies.companyId, companyId)).returning();
    return row;
  },
};
