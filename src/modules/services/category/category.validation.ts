import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import { atLeastOne, booleanQuery, shortText } from "../../../shared/utils/validation";

export const createCategorySchema = z.object({
  name: shortText,
  label: z.string().trim().nullish(),
  isActive: z.boolean().optional(),
});

export const updateCategorySchema = atLeastOne(createCategorySchema.partial());

export const listCategoryQuerySchema = paginationQuerySchema.extend({
  isActive: booleanQuery.optional(),
});

export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;
export type ListCategoryQuery = z.infer<typeof listCategoryQuerySchema>;
