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

export const createDesignationSchema = z.object(
  {
    name: shortText("Name"),
    description: optionalLongText("Description"),
    isActive,
  },
  objectError(),
);

export const updateDesignationSchema = updateSchemaOf(createDesignationSchema);

export const listDesignationQuerySchema = paginationQuerySchema.extend({
  isActive: booleanQuery("isActive").optional(),
});

export type CreateDesignationInput = z.infer<typeof createDesignationSchema>;
export type UpdateDesignationInput = z.infer<typeof updateDesignationSchema>;
export type ListDesignationQuery = z.infer<typeof listDesignationQuerySchema>;
