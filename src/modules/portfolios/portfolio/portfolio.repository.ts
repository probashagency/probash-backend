import { and, asc, desc, eq, ilike, type SQL } from "drizzle-orm";
import { db } from "../../../db";
import { companies, industries, portfolios, services } from "../../../db/schema";
import { getOffset } from "../../../shared/utils/pagination";
import type { ListPortfolioQuery } from "./portfolio.validation";

type PortfolioInsert = typeof portfolios.$inferInsert;

const buildWhere = (query: ListPortfolioQuery) => {
  const filters: SQL[] = [];
  if (query.search) filters.push(ilike(portfolios.name, `%${query.search}%`));
  if (query.company !== undefined) filters.push(eq(portfolios.company, query.company));
  if (query.serviceId !== undefined) filters.push(eq(portfolios.serviceId, query.serviceId));
  if (query.industryId !== undefined) filters.push(eq(portfolios.industryId, query.industryId));
  return and(...filters);
};

export const portfolioRepository = {
  async findMany(query: ListPortfolioQuery) {
    const where = buildWhere(query);
    const [rows, total] = await Promise.all([
      db
        .select({
          portfolio: portfolios,
          company: { companyId: companies.companyId, name: companies.name, logo: companies.logo },
          service: { serviceId: services.serviceId, name: services.name, slug: services.slug },
          industry: { industryId: industries.industryId, name: industries.name, icon: industries.icon },
        })
        .from(portfolios)
        .innerJoin(companies, eq(portfolios.company, companies.companyId))
        .innerJoin(services, eq(portfolios.serviceId, services.serviceId))
        .innerJoin(industries, eq(portfolios.industryId, industries.industryId))
        .where(where)
        .orderBy(query.sortOrder === "asc" ? asc(portfolios.createdAt) : desc(portfolios.createdAt))
        .limit(query.limit)
        .offset(getOffset(query)),
      db.$count(portfolios, where),
    ]);
    return {
      rows: rows.map(({ portfolio, ...rest }) => ({ ...portfolio, ...rest })),
      total,
    };
  },

  findById(portfolioId: number) {
    return db.query.portfolios.findFirst({
      where: eq(portfolios.portfolioId, portfolioId),
      with: {
        company: { columns: { companyId: true, name: true, logo: true } },
        service: { columns: { serviceId: true, name: true, slug: true } },
        industry: true,
        products: true,
      },
    });
  },

  async create(data: PortfolioInsert) {
    const [row] = await db.insert(portfolios).values(data).returning();
    return row!;
  },

  async update(portfolioId: number, data: Partial<PortfolioInsert>) {
    const [row] = await db.update(portfolios).set(data).where(eq(portfolios.portfolioId, portfolioId)).returning();
    return row;
  },

  async remove(portfolioId: number) {
    const [row] = await db.delete(portfolios).where(eq(portfolios.portfolioId, portfolioId)).returning();
    return row;
  },
};
