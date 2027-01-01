import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import { atLeastOne, booleanQuery, phoneNumber, shortText } from "../../../shared/utils/validation";

export const createClientSchema = z.object({
  name: shortText,
  description: z.string().trim().nullish(),
  isActive: z.boolean().optional(),
  phone: phoneNumber.nullish(),
  email: z.email().trim().toLowerCase().max(255).nullish(),
  whatsapp: phoneNumber.nullish(),
});

export const updateClientSchema = atLeastOne(createClientSchema.partial());

export const listClientQuerySchema = paginationQuerySchema.extend({
  isActive: booleanQuery.optional(),
});

export type CreateClientInput = z.infer<typeof createClientSchema>;
export type UpdateClientInput = z.infer<typeof updateClientSchema>;
export type ListClientQuery = z.infer<typeof listClientQuerySchema>;
