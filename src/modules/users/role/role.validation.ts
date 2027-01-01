import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import { atLeastOne, booleanQuery } from "../../../shared/utils/validation";

export const createRoleSchema = z.object({
  name: z
    .string()
    .trim()
    .toLowerCase()
    .min(2)
    .max(255)
    .regex(/^[a-z_]+$/, "Use lowercase letters and underscores, e.g. super_admin"),
  description: z.string().trim().nullish(),
  isActive: z.boolean().optional(),
});

export const updateRoleSchema = atLeastOne(createRoleSchema.partial());

export const listRolesQuerySchema = paginationQuerySchema.extend({
  isActive: booleanQuery.optional(),
});

export type CreateRoleInput = z.infer<typeof createRoleSchema>;
export type UpdateRoleInput = z.infer<typeof updateRoleSchema>;
export type ListRolesQuery = z.infer<typeof listRolesQuerySchema>;
