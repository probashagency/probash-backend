import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import {
  bool,
  booleanQuery,
  email,
  intId,
  isActive,
  objectError,
  shortText,
  updateSchemaOf,
} from "../../../shared/utils/validation";
import { passwordRule } from "../auth/auth.validation";

export const createUserSchema = z.object(
  {
    email: email(),
    password: passwordRule,
    name: shortText("Name"),
    role: intId("Role"),
    isVerified: bool("isVerified").default(false),
    isActive,
  },
  objectError(),
);

/** Password changes go through PATCH /users/:id/password or /auth/change-password. */
export const updateUserSchema = updateSchemaOf(createUserSchema.omit({ password: true }));

export const resetUserPasswordSchema = z.object({ password: passwordRule }, objectError());

export const listUserQuerySchema = paginationQuerySchema.extend({
  role: intId("role").optional(),
  isActive: booleanQuery("isActive").optional(),
  isVerified: booleanQuery("isVerified").optional(),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type ListUserQuery = z.infer<typeof listUserQuerySchema>;
