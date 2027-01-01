import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import {
  booleanQuery,
  email,
  isActive,
  objectError,
  optionalLongText,
  phoneNumber,
  shortText,
  updateSchemaOf,
} from "../../../shared/utils/validation";

export const createClientSchema = z.object(
  {
    name: shortText("Name"),
    description: optionalLongText("Description"),
    isActive,
    phone: phoneNumber().nullish(),
    email: email().nullish(),
    whatsapp: phoneNumber("WhatsApp number").nullish(),
  },
  objectError(),
);

export const updateClientSchema = updateSchemaOf(createClientSchema);

export const listClientQuerySchema = paginationQuerySchema.extend({
  isActive: booleanQuery("isActive").optional(),
});

export type CreateClientInput = z.infer<typeof createClientSchema>;
export type UpdateClientInput = z.infer<typeof updateClientSchema>;
export type ListClientQuery = z.infer<typeof listClientQuerySchema>;
