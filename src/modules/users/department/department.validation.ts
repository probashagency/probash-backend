import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import {
  booleanQuery,
  isActive,
  longText,
  objectError,
  shortText,
  updateSchemaOf,
  uuid,
} from "../../../shared/utils/validation";

export const createDepartmentSchema = z.object(
  {
    name: shortText("Name"),
    /** employee_id of the department head */
    head: uuid("Department head").nullish(),
    description: longText("Description"),
    isActive,
  },
  objectError(),
);

export const updateDepartmentSchema = updateSchemaOf(createDepartmentSchema);

export const listDepartmentQuerySchema = paginationQuerySchema.extend({
  isActive: booleanQuery("isActive").optional(),
});

export type CreateDepartmentInput = z.infer<typeof createDepartmentSchema>;
export type UpdateDepartmentInput = z.infer<typeof updateDepartmentSchema>;
export type ListDepartmentQuery = z.infer<typeof listDepartmentQuerySchema>;
