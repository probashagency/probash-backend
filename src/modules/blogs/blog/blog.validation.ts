import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import { atLeastOne, booleanQuery, shortText, slug, url } from "../../../shared/utils/validation";
import { createSeoSchema, updateSeoSchema } from "../../services/seo/seo.validation";

export const createBlogSchema = z.object({
  title: shortText,
  slug,
  content: z.string().trim().min(1),
  thumbnail: url.min(1),
  isActive: z.boolean().optional(),
  tags: z.array(shortText).nullish(),
  author: z.coerce.number().int().positive(),
  /** The blog's SEO row is created together with the blog. */
  seo: createSeoSchema,
  /** Replaces the blog's related services when sent. */
  serviceIds: z.array(z.uuid()).optional(),
});

export const updateBlogSchema = atLeastOne(
  createBlogSchema.omit({ seo: true }).partial().extend({ seo: updateSeoSchema.optional() }),
);

export const listBlogQuerySchema = paginationQuerySchema.extend({
  author: z.coerce.number().int().positive().optional(),
  tag: z.string().trim().min(1).optional(),
  serviceId: z.uuid().optional(),
  isActive: booleanQuery.optional(),
});

export const slugParam = z.object({ slug: z.string().trim().min(1) });

export type CreateBlogInput = z.infer<typeof createBlogSchema>;
export type UpdateBlogInput = z.infer<typeof updateBlogSchema>;
export type ListBlogQuery = z.infer<typeof listBlogQuerySchema>;
