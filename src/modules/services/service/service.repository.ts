import { and, asc, desc, eq, exists, ilike, or, type SQL } from "drizzle-orm";
import { db, type DbClient } from "../../../db";
import {
  seoMetadata,
  serviceCategories,
  serviceDepartments,
  serviceDetails,
  services,
} from "../../../db/schema";
import { getOffset } from "../../../shared/utils/pagination";
import type { ListServiceQuery } from "./service.validation";

type ServiceInsert = typeof services.$inferInsert;
type SeoInsert = typeof seoMetadata.$inferInsert;
type DetailsInsert = Omit<typeof serviceDetails.$inferInsert, "serviceId" | "seo">;

const buildWhere = (query: ListServiceQuery) => {
  const filters: SQL[] = [];
  if (query.search) {
    const term = `%${query.search}%`;
    filters.push(or(ilike(services.name, term), ilike(services.tagline, term))!);
  }
  if (query.category !== undefined) filters.push(eq(services.category, query.category));
  if (query.isActive !== undefined) filters.push(eq(services.isActive, query.isActive));
  if (query.department !== undefined) {
    filters.push(
      exists(
        db
          .select()
          .from(serviceDepartments)
          .where(
            and(
              eq(serviceDepartments.serviceId, services.serviceId),
              eq(serviceDepartments.departmentId, query.department),
            ),
          ),
      ),
    );
  }
  return and(...filters);
};

/** Relations loaded for a full service page. */
const fullServiceWith = {
  category: true,
  details: { with: { seo: true } },
  packages: true,
  faqs: true,
  departments: { with: { department: { columns: { departmentId: true, name: true } } } },
} as const;

export const serviceRepository = {
  async findMany(query: ListServiceQuery) {
    const where = buildWhere(query);
    const [rows, total] = await Promise.all([
      db
        .select({
          service: services,
          category: {
            serviceCategoryId: serviceCategories.serviceCategoryId,
            name: serviceCategories.name,
          },
        })
        .from(services)
        .leftJoin(serviceCategories, eq(services.category, serviceCategories.serviceCategoryId))
        .where(where)
        .orderBy(query.sortOrder === "asc" ? asc(services.createdAt) : desc(services.createdAt))
        .limit(query.limit)
        .offset(getOffset(query)),
      db.$count(services, where),
    ]);
    return { rows: rows.map(({ service, category }) => ({ ...service, category })), total };
  },

  async findFull(where: SQL) {
    const row = await db.query.services.findFirst({ where, with: fullServiceWith });
    if (!row) return undefined;
    return { ...row, departments: row.departments.map((link) => link.department) };
  },

  findFullById(serviceId: string) {
    return this.findFull(eq(services.serviceId, serviceId));
  },

  findFullBySlug(slug: string) {
    return this.findFull(eq(services.slug, slug));
  },

  async findById(serviceId: string, tx: DbClient = db) {
    const [row] = await tx.select().from(services).where(eq(services.serviceId, serviceId)).limit(1);
    return row;
  },

  async slugTaken(slug: string, exceptServiceId?: string) {
    const [row] = await db
      .select({ serviceId: services.serviceId })
      .from(services)
      .where(eq(services.slug, slug))
      .limit(1);
    return !!row && row.serviceId !== exceptServiceId;
  },

  async create(data: ServiceInsert, tx: DbClient = db) {
    const [row] = await tx.insert(services).values(data).returning();
    return row!;
  },

  async update(serviceId: string, data: Partial<ServiceInsert>, tx: DbClient = db) {
    if (Object.keys(data).length === 0) return this.findById(serviceId, tx);
    const [row] = await tx.update(services).set(data).where(eq(services.serviceId, serviceId)).returning();
    return row;
  },

  async replaceDepartments(serviceId: string, departmentIds: number[], tx: DbClient = db) {
    await tx.delete(serviceDepartments).where(eq(serviceDepartments.serviceId, serviceId));
    if (departmentIds.length) {
      await tx
        .insert(serviceDepartments)
        .values([...new Set(departmentIds)].map((departmentId) => ({ serviceId, departmentId })));
    }
  },

  async findDetails(serviceId: string, tx: DbClient = db) {
    const [row] = await tx
      .select()
      .from(serviceDetails)
      .where(eq(serviceDetails.serviceId, serviceId))
      .limit(1);
    return row;
  },

  async createDetails(serviceId: string, seo: SeoInsert, details: DetailsInsert, tx: DbClient) {
    const [seoRow] = await tx.insert(seoMetadata).values(seo).returning();
    await tx.insert(serviceDetails).values({ ...details, serviceId, seo: seoRow!.seoMetadataId });
  },

  async updateDetails(
    existing: { serviceDetailsId: number; seo: string },
    seo: SeoInsert,
    details: DetailsInsert,
    tx: DbClient,
  ) {
    await tx.update(seoMetadata).set(seo).where(eq(seoMetadata.seoMetadataId, existing.seo));
    await tx
      .update(serviceDetails)
      .set(details)
      .where(eq(serviceDetails.serviceDetailsId, existing.serviceDetailsId));
  },

  async remove(serviceId: string, tx: DbClient = db) {
    const [row] = await tx.delete(services).where(eq(services.serviceId, serviceId)).returning();
    return row;
  },

  async removeSeo(seoMetadataId: string, tx: DbClient = db) {
    await tx.delete(seoMetadata).where(eq(seoMetadata.seoMetadataId, seoMetadataId));
  },
};
