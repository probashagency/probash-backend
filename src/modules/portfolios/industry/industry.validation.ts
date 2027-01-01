import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import { atLeastOne, shortText, url } from "../../../shared/utils/validation";

export const createIndustrySchema = z.object({
  name: shortText,
  icon: url.min(1),
});

export const updateIndustrySchema = atLeastOne(createIndustrySchema.partial());

export const listIndustryQuerySchema = paginationQuerySchema;

export type CreateIndustryInput = z.infer<typeof createIndustrySchema>;
export type UpdateIndustryInput = z.infer<typeof updateIndustrySchema>;
export type ListIndustryQuery = z.infer<typeof listIndustryQuerySchema>;
