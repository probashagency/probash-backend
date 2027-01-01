import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import {
  booleanQuery,
  isActive,
  objectError,
  optionalLongText,
  shortText,
  updateSchemaOf,
} from "../../../shared/utils/validation";

export const createCategorySchema = z.object(
  {
    name: shortText("Name"),
    label: optionalLongText("Label"),
    isActive,
  },
  objectError(),
);

export const updateCategorySchema = updateSchemaOf(createCategorySchema);

export const listCategoryQuerySchema = paginationQuerySchema.extend({
  isActive: booleanQuery("isActive").optional(),
});

export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;
export type ListCategoryQuery = z.infer<typeof listCategoryQuerySchema>;
