import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import { atLeastOne, booleanQuery, shortText } from "../../../shared/utils/validation";
import { passwordRule } from "../auth/auth.validation";

export const createUserSchema = z.object({
  email: z.email().trim().toLowerCase().max(255),
  password: passwordRule,
  name: shortText,
  role: z.coerce.number().int().positive(),
  isVerified: z.boolean().optional(),
  isActive: z.boolean().optional(),
});

/** Password changes go through PATCH /users/:id/password or /auth/change-password. */
export const updateUserSchema = atLeastOne(createUserSchema.omit({ password: true }).partial());

export const resetUserPasswordSchema = z.object({ password: passwordRule });

export const listUserQuerySchema = paginationQuerySchema.extend({
  role: z.coerce.number().int().positive().optional(),
  isActive: booleanQuery.optional(),
  isVerified: booleanQuery.optional(),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type ListUserQuery = z.infer<typeof listUserQuerySchema>;
