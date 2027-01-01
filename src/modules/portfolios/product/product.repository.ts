import { and, asc, desc, eq, ilike, type SQL } from "drizzle-orm";
import { db, type DbClient } from "../../../db";
import { productCompanies, products } from "../../../db/schema";
import { getOffset } from "../../../shared/utils/pagination";
import type { ListProductQuery } from "./product.validation";

type ProductInsert = typeof products.$inferInsert;

const buildWhere = (query: ListProductQuery) => {
  const filters: SQL[] = [];
  if (query.search) filters.push(ilike(products.name, `%${query.search}%`));
  if (query.portfolioId !== undefined) filters.push(eq(products.portfolioId, query.portfolioId));
  return and(...filters);
};

const companyColumns = { columns: { companyId: true, name: true, logo: true } } as const;

export const productRepository = {
  async findMany(query: ListProductQuery) {
    const where = buildWhere(query);
    const [rows, total] = await Promise.all([
      db.query.products.findMany({
        where,
        with: { companies: { with: { company: companyColumns } } },
        orderBy: query.sortOrder === "asc" ? asc(products.createdAt) : desc(products.createdAt),
        limit: query.limit,
        offset: getOffset(query),
      }),
      db.$count(products, where),
    ]);
    return {
      rows: rows.map((p) => ({ ...p, companies: p.companies.map((link) => link.company) })),
      total,
    };
  },

  async findById(productId: number) {
    const row = await db.query.products.findFirst({
      where: eq(products.productId, productId),
      with: {
        portfolio: { columns: { portfolioId: true, name: true, thumbnail: true } },
        companies: { with: { company: companyColumns } },
      },
    });
    if (!row) return undefined;
    return { ...row, companies: row.companies.map((link) => link.company) };
  },

  async create(data: ProductInsert, tx: DbClient = db) {
    const [row] = await tx.insert(products).values(data).returning();
    return row!;
  },

  async update(productId: number, data: Partial<ProductInsert>, tx: DbClient = db) {
    if (Object.keys(data).length === 0) {
      const [row] = await tx.select().from(products).where(eq(products.productId, productId));
      return row;
    }
    const [row] = await tx.update(products).set(data).where(eq(products.productId, productId)).returning();
    return row;
  },

  async replaceCompanies(productId: number, companyIds: string[], tx: DbClient = db) {
    await tx.delete(productCompanies).where(eq(productCompanies.productId, productId));
    if (companyIds.length) {
      await tx.insert(productCompanies).values([...new Set(companyIds)].map((companyId) => ({ productId, companyId })));
    }
  },

  async remove(productId: number) {
    const [row] = await db.delete(products).where(eq(products.productId, productId)).returning();
    return row;
  },
};
