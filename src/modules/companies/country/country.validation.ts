import { z } from "zod";
import { limitQuery, paginationQuerySchema, sortOrderQuery } from "../../../shared/utils/pagination";
import { objectError, shortText, updateSchemaOf } from "../../../shared/utils/validation";

export const createCountrySchema = z.object({ name: shortText("Name") }, objectError());

export const updateCountrySchema = updateSchemaOf(createCountrySchema);

export const listCountryQuerySchema = paginationQuerySchema.extend({
  // countries are a short lookup list, so allow fetching them all at once
  limit: limitQuery(300, 300),
  sortOrder: sortOrderQuery("asc"),
});

export type CreateCountryInput = z.infer<typeof createCountrySchema>;
export type UpdateCountryInput = z.infer<typeof updateCountrySchema>;
export type ListCountryQuery = z.infer<typeof listCountryQuerySchema>;
