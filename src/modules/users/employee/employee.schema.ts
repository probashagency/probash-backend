import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import { atLeastOne, booleanQuery, phoneNumber, url } from "../../../shared/utils/validation";

export const createEmployeeSchema = z.object({
  /** user_id of an existing user; each user can have one employee profile */
  user: z.uuid(),
  phone: phoneNumber,
  image: url.nullish(),
  gender: z.enum(["male", "female", "others"]).nullish(),
  dateOfBirth: z.coerce.date().nullish(),
  address: z.string().trim().min(1),
  nid: z.coerce.number().int().positive().max(Number.MAX_SAFE_INTEGER),
  isActive: z.boolean().optional(),
  joiningDate: z.coerce.date(),
  designation: z.coerce.number().int().positive().nullish(),
  department: z.coerce.number().int().positive().nullish(),
  salary: z.coerce.number().int().nonnegative(),
});

export const updateEmployeeSchema = atLeastOne(createEmployeeSchema.omit({ user: true }).partial());

export const listEmployeeQuerySchema = paginationQuerySchema.extend({
  department: z.coerce.number().int().positive().optional(),
  designation: z.coerce.number().int().positive().optional(),
  isActive: booleanQuery.optional(),
});

export type CreateEmployeeInput = z.infer<typeof createEmployeeSchema>;
export type UpdateEmployeeInput = z.infer<typeof updateEmployeeSchema>;
export type ListEmployeeQuery = z.infer<typeof listEmployeeQuerySchema>;
