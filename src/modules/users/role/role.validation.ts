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

export const createRoleSchema = z.object(
  {
    name: shortText("Name")
      .toLowerCase()
      .min(2, { error: "Name must be at least 2 characters", abort: true })
      .regex(/^[a-z_]+$/, "Use lowercase letters and underscores, e.g. super_admin"),
    description: optionalLongText("Description"),
    isActive,
  },
  objectError(),
);

export const updateRoleSchema = updateSchemaOf(createRoleSchema);

export const listRolesQuerySchema = paginationQuerySchema.extend({
  isActive: booleanQuery("isActive").optional(),
});

export type CreateRoleInput = z.infer<typeof createRoleSchema>;
export type UpdateRoleInput = z.infer<typeof updateRoleSchema>;
export type ListRolesQuery = z.infer<typeof listRolesQuerySchema>;
