import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import { atLeastOne, booleanQuery, shortText } from "../../../shared/utils/validation";

export const createDepartmentSchema = z.object({
  name: shortText,
  /** employee_id of the department head */
  head: z.uuid().nullish(),
  description: z.string().trim().min(1),
  isActive: z.boolean().optional(),
});

export const updateDepartmentSchema = atLeastOne(createDepartmentSchema.partial());

export const listDepartmentQuerySchema = paginationQuerySchema.extend({
  isActive: booleanQuery.optional(),
});

export type CreateDepartmentInput = z.infer<typeof createDepartmentSchema>;
export type UpdateDepartmentInput = z.infer<typeof updateDepartmentSchema>;
export type ListDepartmentQuery = z.infer<typeof listDepartmentQuerySchema>;
