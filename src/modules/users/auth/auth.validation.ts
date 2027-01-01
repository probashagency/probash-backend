import { z } from "zod";
import { email, fieldError, objectError } from "../../../shared/utils/validation";

export const loginSchema = z.object(
  {
    email: email(),
    password: z.string({ error: fieldError("Password", "text") }).min(1, "Password is required"),
  },
  objectError(),
);

export const passwordRule = z
  .string({ error: fieldError("Password", "text") })
  .min(8, { error: "Password must be at least 8 characters", abort: true })
  .max(72, "Password must be at most 72 characters") // bcrypt only reads 72 bytes
  .regex(/[A-Za-z]/, "Password must contain a letter")
  .regex(/[0-9]/, "Password must contain a number");

export const changePasswordSchema = z
  .object(
    {
      currentPassword: z
        .string({ error: fieldError("Current password", "text") })
        .min(1, "Current password is required"),
      newPassword: passwordRule,
    },
    objectError(),
  )
  .refine((d) => d.currentPassword !== d.newPassword, {
    path: ["newPassword"],
    message: "New password must be different from the current one",
  });

export type LoginInput = z.infer<typeof loginSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
