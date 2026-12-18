import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import { atLeastOne, shortText } from "../../../shared/utils/validation";

export const createCountrySchema = z.object({
  name: shortText,
});

export const updateCountrySchema = atLeastOne(createCountrySchema.partial());

export const listCountryQuerySchema = paginationQuerySchema.extend({
  // countries are a short lookup list, so allow fetching them all at once
  limit: z.coerce.number().int().min(1).max(300).default(300),
  sortOrder: z.enum(["asc", "desc"]).default("asc"),
});

export type CreateCountryInput = z.infer<typeof createCountrySchema>;
export type UpdateCountryInput = z.infer<typeof updateCountrySchema>;
export type ListCountryQuery = z.infer<typeof listCountryQuerySchema>;
