import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import { objectError, shortText, updateSchemaOf, url } from "../../../shared/utils/validation";

export const createIndustrySchema = z.object(
  {
    name: shortText("Name"),
    icon: url("Icon"),
  },
  objectError(),
);

export const updateIndustrySchema = updateSchemaOf(createIndustrySchema);

export const listIndustryQuerySchema = paginationQuerySchema;

export type CreateIndustryInput = z.infer<typeof createIndustrySchema>;
export type UpdateIndustryInput = z.infer<typeof updateIndustrySchema>;
export type ListIndustryQuery = z.infer<typeof listIndustryQuerySchema>;
