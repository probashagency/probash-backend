import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import { atLeastOne, booleanQuery, phoneNumber, shortText, url } from "../../../shared/utils/validation";

export const createCompanySchema = z.object({
  name: shortText,
  description: z.string().trim().nullish(),
  isActive: z.boolean().optional(),
  phone: phoneNumber.nullish(),
  country: z.coerce.number().int().positive(),
  email: z.email().trim().toLowerCase().max(255).nullish(),
  whatsapp: phoneNumber.nullish(),
  logo: url.min(1),
  /** Replaces the company's client links when sent. */
  clientIds: z.array(z.uuid()).optional(),
});

export const updateCompanySchema = atLeastOne(createCompanySchema.partial());

export const listCompanyQuerySchema = paginationQuerySchema.extend({
  country: z.coerce.number().int().positive().optional(),
  isActive: booleanQuery.optional(),
});

export type CreateCompanyInput = z.infer<typeof createCompanySchema>;
export type UpdateCompanyInput = z.infer<typeof updateCompanySchema>;
export type ListCompanyQuery = z.infer<typeof listCompanyQuerySchema>;
