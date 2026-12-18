import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import { atLeastOne, optionalShortText, shortText, url } from "../../../shared/utils/validation";

export const createAuthorSchema = z.object({
  name: shortText,
  email: z.email().trim().toLowerCase().max(255).nullish(),
  image: url.nullish(),
  designation: optionalShortText,
});

export const updateAuthorSchema = atLeastOne(createAuthorSchema.partial());

export const listAuthorQuerySchema = paginationQuerySchema;

export type CreateAuthorInput = z.infer<typeof createAuthorSchema>;
export type UpdateAuthorInput = z.infer<typeof updateAuthorSchema>;
export type ListAuthorQuery = z.infer<typeof listAuthorQuerySchema>;
