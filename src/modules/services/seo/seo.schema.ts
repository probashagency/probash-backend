import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import { atLeastOne, shortText, url } from "../../../shared/utils/validation";

export const createSeoSchema = z.object({
  metaTitle: shortText,
  metaDescription: z.string().trim().min(1),
  keywords: z.array(shortText).nullish(),
  ogImage: url.nullish(),
  /** Optional key for static pages, e.g. "home", "about", "contact". */
  pageKey: z.string().trim().min(1).max(255).nullish(),
});

export const updateSeoSchema = atLeastOne(createSeoSchema.partial());

export const listSeoQuerySchema = paginationQuerySchema;

export const seoLookupParam = z.object({ pageKey: z.string().trim().min(1) });

export type CreateSeoInput = z.infer<typeof createSeoSchema>;
export type UpdateSeoInput = z.infer<typeof updateSeoSchema>;
export type ListSeoQuery = z.infer<typeof listSeoQuerySchema>;
