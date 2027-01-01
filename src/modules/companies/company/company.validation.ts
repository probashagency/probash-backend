import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import {
  booleanQuery,
  email,
  intId,
  isActive,
  list,
  objectError,
  optionalLongText,
  phoneNumber,
  shortText,
  updateSchemaOf,
  url,
  uuid,
} from "../../../shared/utils/validation";

export const createCompanySchema = z.object(
  {
    name: shortText("Name"),
    description: optionalLongText("Description"),
    isActive,
    phone: phoneNumber().nullish(),
    country: intId("Country"),
    email: email().nullish(),
    whatsapp: phoneNumber("WhatsApp number").nullish(),
    logo: url("Logo"),
    /** Replaces the company's client links when sent. */
    clientIds: list("Clients", uuid("Client")).optional(),
  },
  objectError(),
);

export const updateCompanySchema = updateSchemaOf(createCompanySchema);

export const listCompanyQuerySchema = paginationQuerySchema.extend({
  country: intId("country").optional(),
  isActive: booleanQuery("isActive").optional(),
});

export type CreateCompanyInput = z.infer<typeof createCompanySchema>;
export type UpdateCompanyInput = z.infer<typeof updateCompanySchema>;
export type ListCompanyQuery = z.infer<typeof listCompanyQuerySchema>;
