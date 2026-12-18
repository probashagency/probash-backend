import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import { atLeastOne, booleanQuery, shortText } from "../../../shared/utils/validation";

export const createDesignationSchema = z.object({
  name: shortText,
  description: z.string().trim().nullish(),
  isActive: z.boolean().optional(),
});

export const updateDesignationSchema = atLeastOne(createDesignationSchema.partial());

export const listDesignationQuerySchema = paginationQuerySchema.extend({
  isActive: booleanQuery.optional(),
});

export type CreateDesignationInput = z.infer<typeof createDesignationSchema>;
export type UpdateDesignationInput = z.infer<typeof updateDesignationSchema>;
export type ListDesignationQuery = z.infer<typeof listDesignationQuerySchema>;
