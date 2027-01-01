import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import { atLeastOne, shortText, url } from "../../../shared/utils/validation";

export const createProductSchema = z.object({
  name: shortText,
  thumbnail: url.min(1),
  portfolioId: z.coerce.number().int().positive().nullish(),
  /** Replaces the product's company links when sent. */
  companyIds: z.array(z.uuid()).optional(),
});

export const updateProductSchema = atLeastOne(createProductSchema.partial());

export const listProductQuerySchema = paginationQuerySchema.extend({
  portfolioId: z.coerce.number().int().positive().optional(),
});

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
export type ListProductQuery = z.infer<typeof listProductQuerySchema>;
