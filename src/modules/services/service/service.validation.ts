import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import { atLeastOne, booleanQuery, jsonValue, phoneNumber, shortText, slug, url } from "../../../shared/utils/validation";
import { createSeoSchema } from "../seo/seo.validation";

export const createServiceSchema = z.object({
  name: shortText,
  slug,
  category: z.coerce.number().int().positive().nullish(),
  isActive: z.boolean().optional(),
  tagline: z.string().trim().max(255).nullish(),
  icon: url.nullish(),
  whatsapp: phoneNumber.nullish(),
  logo: url.min(1),
  /** Replaces the service's department links when sent. */
  departmentIds: z.array(z.coerce.number().int().positive()).optional(),
});

export const updateServiceSchema = atLeastOne(createServiceSchema.partial());

/**
 * PUT /services/:id/details: creates the details page the first time, replaces it after.
 * The JSONB sections are free-form so the frontend owns their shape.
 */
export const upsertServiceDetailsSchema = z.object({
  seo: createSeoSchema,
  hero: jsonValue,
  overview: jsonValue,
  benefits: jsonValue,
  package: jsonValue,
  comparison: jsonValue,
  workingProcess: jsonValue,
  whyChoose: jsonValue,
});

export const listServiceQuerySchema = paginationQuerySchema.extend({
  category: z.coerce.number().int().positive().optional(),
  department: z.coerce.number().int().positive().optional(),
  isActive: booleanQuery.optional(),
});

export const slugParam = z.object({ slug: z.string().trim().min(1) });

export type CreateServiceInput = z.infer<typeof createServiceSchema>;
export type UpdateServiceInput = z.infer<typeof updateServiceSchema>;
export type UpsertServiceDetailsInput = z.infer<typeof upsertServiceDetailsSchema>;
export type ListServiceQuery = z.infer<typeof listServiceQuerySchema>;
