import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import {
  email,
  objectError,
  optionalShortText,
  optionalUrl,
  shortText,
  updateSchemaOf,
} from "../../../shared/utils/validation";

export const createAuthorSchema = z.object(
  {
    name: shortText("Name"),
    email: email().nullish(),
    image: optionalUrl("Image"),
    designation: optionalShortText("Designation"),
  },
  objectError(),
);

export const updateAuthorSchema = updateSchemaOf(createAuthorSchema);

export const listAuthorQuerySchema = paginationQuerySchema;

export type CreateAuthorInput = z.infer<typeof createAuthorSchema>;
export type UpdateAuthorInput = z.infer<typeof updateAuthorSchema>;
export type ListAuthorQuery = z.infer<typeof listAuthorQuerySchema>;
