import { db } from "../../../db";
import { AppError } from "../../../shared/errors/AppError";
import { buildMeta } from "../../../shared/utils/pagination";
import { compact } from "../../../shared/utils/validation";
import { blogRepository } from "./blog.repository";
import type { CreateBlogInput, ListBlogQuery, UpdateBlogInput } from "./blog.validation";

const assertSlugFree = async (slug: string, exceptBlogId?: string) => {
  if (await blogRepository.slugTaken(slug, exceptBlogId)) {
    throw AppError.conflict(`Slug "${slug}" is already used by another blog`);
  }
};

export const blogService = {
  async list(query: ListBlogQuery, canSeeAll = false) {
    const q = canSeeAll ? query : { ...query, isActive: true };
    const { rows, total } = await blogRepository.findMany(q);
    return { data: rows, meta: buildMeta(q, total) };
  },

  async getById(id: string, canSeeAll = false) {
    const blog = await blogRepository.findFullById(id);
    if (!blog || (!canSeeAll && !blog.isActive)) throw AppError.notFound("Blog");
    return blog;
  },

  async getBySlug(slug: string, canSeeAll = false) {
    const blog = await blogRepository.findFullBySlug(slug);
    if (!blog || (!canSeeAll && !blog.isActive)) throw AppError.notFound("Blog");
    return blog;
  },

  async create({ seo, serviceIds, ...input }: CreateBlogInput) {
    await assertSlugFree(input.slug);
    const { blogId } = await db.transaction(async (tx) => {
      const seoRow = await blogRepository.createSeo(seo, tx);
      const blog = await blogRepository.create({ ...input, seo: seoRow.seoMetadataId }, tx);
      if (serviceIds) await blogRepository.replaceServices(blog.blogId, serviceIds, tx);
      return blog;
    });
    return this.getById(blogId, true);
  },

  async update(id: string, { seo, serviceIds, ...input }: UpdateBlogInput) {
    if (input.slug) await assertSlugFree(input.slug, id);
    await db.transaction(async (tx) => {
      const blog = await blogRepository.findById(id, tx);
      if (!blog) throw AppError.notFound("Blog");
      await blogRepository.update(id, compact(input), tx);
      if (seo) await blogRepository.updateSeo(blog.seo, compact(seo), tx);
      if (serviceIds) await blogRepository.replaceServices(id, serviceIds, tx);
    });
    return this.getById(id, true);
  },

  /** Deletes the blog and its SEO row. */
  async remove(id: string) {
    return db.transaction(async (tx) => {
      const blog = await blogRepository.remove(id, tx);
      if (!blog) throw AppError.notFound("Blog");
      await blogRepository.removeSeo(blog.seo, tx);
      return blog;
    });
  },
};
