import { and, arrayContains, asc, desc, eq, exists, ilike, type SQL } from "drizzle-orm";
import { db, type DbClient } from "../../../db";
import { authors, blogServices, blogs, seoMetadata } from "../../../db/schema";
import { getOffset } from "../../../shared/utils/pagination";
import type { ListBlogQuery } from "./blog.validation";

type BlogInsert = typeof blogs.$inferInsert;
type SeoInsert = typeof seoMetadata.$inferInsert;

const buildWhere = (query: ListBlogQuery) => {
  const filters: SQL[] = [];
  if (query.search) filters.push(ilike(blogs.title, `%${query.search}%`));
  if (query.author !== undefined) filters.push(eq(blogs.author, query.author));
  if (query.tag !== undefined) filters.push(arrayContains(blogs.tags, [query.tag]));
  if (query.isActive !== undefined) filters.push(eq(blogs.isActive, query.isActive));
  if (query.serviceId !== undefined) {
    filters.push(
      exists(
        db
          .select()
          .from(blogServices)
          .where(and(eq(blogServices.blogId, blogs.blogId), eq(blogServices.serviceId, query.serviceId))),
      ),
    );
  }
  return and(...filters);
};

export const blogRepository = {
  /** List rows leave out `content` to keep the payload small. */
  async findMany(query: ListBlogQuery) {
    const where = buildWhere(query);
    const [rows, total] = await Promise.all([
      db
        .select({
          blogId: blogs.blogId,
          title: blogs.title,
          slug: blogs.slug,
          thumbnail: blogs.thumbnail,
          isActive: blogs.isActive,
          tags: blogs.tags,
          createdAt: blogs.createdAt,
          updatedAt: blogs.updatedAt,
          author: { authorId: authors.authorId, name: authors.name, image: authors.image },
        })
        .from(blogs)
        .innerJoin(authors, eq(blogs.author, authors.authorId))
        .where(where)
        .orderBy(query.sortOrder === "asc" ? asc(blogs.createdAt) : desc(blogs.createdAt))
        .limit(query.limit)
        .offset(getOffset(query)),
      db.$count(blogs, where),
    ]);
    return { rows, total };
  },

  async findFull(where: SQL) {
    const row = await db.query.blogs.findFirst({
      where,
      with: {
        author: true,
        seo: true,
        services: { with: { service: { columns: { serviceId: true, name: true, slug: true } } } },
      },
    });
    if (!row) return undefined;
    return { ...row, services: row.services.map((link) => link.service) };
  },

  findFullById(blogId: string) {
    return this.findFull(eq(blogs.blogId, blogId));
  },

  findFullBySlug(slug: string) {
    return this.findFull(eq(blogs.slug, slug));
  },

  async findById(blogId: string, tx: DbClient = db) {
    const [row] = await tx.select().from(blogs).where(eq(blogs.blogId, blogId)).limit(1);
    return row;
  },

  async slugTaken(slug: string, exceptBlogId?: string) {
    const [row] = await db.select({ blogId: blogs.blogId }).from(blogs).where(eq(blogs.slug, slug)).limit(1);
    return !!row && row.blogId !== exceptBlogId;
  },

  async createSeo(data: SeoInsert, tx: DbClient) {
    const [row] = await tx.insert(seoMetadata).values(data).returning();
    return row!;
  },

  async updateSeo(seoMetadataId: string, data: Partial<SeoInsert>, tx: DbClient) {
    if (Object.keys(data).length === 0) return;
    await tx.update(seoMetadata).set(data).where(eq(seoMetadata.seoMetadataId, seoMetadataId));
  },

  async removeSeo(seoMetadataId: string, tx: DbClient) {
    await tx.delete(seoMetadata).where(eq(seoMetadata.seoMetadataId, seoMetadataId));
  },

  async create(data: BlogInsert, tx: DbClient) {
    const [row] = await tx.insert(blogs).values(data).returning();
    return row!;
  },

  async update(blogId: string, data: Partial<BlogInsert>, tx: DbClient) {
    if (Object.keys(data).length === 0) return;
    await tx.update(blogs).set(data).where(eq(blogs.blogId, blogId));
  },

  async replaceServices(blogId: string, serviceIds: string[], tx: DbClient) {
    await tx.delete(blogServices).where(eq(blogServices.blogId, blogId));
    if (serviceIds.length) {
      await tx.insert(blogServices).values([...new Set(serviceIds)].map((serviceId) => ({ blogId, serviceId })));
    }
  },

  async remove(blogId: string, tx: DbClient) {
    const [row] = await tx.delete(blogs).where(eq(blogs.blogId, blogId)).returning();
    return row;
  },
};
