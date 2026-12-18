import { z } from "zod";

/** Reusable zod pieces shared by the module schemas. */

export const uuidParam = z.object({ id: z.uuid("Invalid id") });
export const intIdParam = z.object({ id: z.coerce.number().int().positive("Invalid id") });

/** "true" / "false" query strings -> boolean. */
export const booleanQuery = z
  .enum(["true", "false"])
  .transform((v) => v === "true");

export const slug = z
  .string()
  .trim()
  .min(1)
  .max(255)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase words separated by hyphens");

/** Phone numbers are stored as BIGINT in schema.sql. Accepts "01712345678" or 8801712345678. */
export const phoneNumber = z.coerce
  .number()
  .int()
  .positive()
  .max(Number.MAX_SAFE_INTEGER, "Number is too large");

export const shortText = z.string().trim().min(1).max(255);
export const optionalShortText = z.string().trim().max(255).nullish();
export const url = z.string().trim().max(255);

/** Any JSON value, for JSONB columns. */
export const jsonValue: z.ZodType<import("../../db/schema").JsonValue> = z.lazy(() =>
  z.union([
    z.string(),
    z.number(),
    z.boolean(),
    z.null(),
    z.array(jsonValue),
    z.record(z.string(), jsonValue),
  ]),
);

/** Drop keys whose value is undefined, so a PATCH only touches the fields that were sent. */
export const compact = <T extends Record<string, unknown>>(obj: T) =>
  Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined)) as {
    [K in keyof T]?: Exclude<T[K], undefined>;
  };

export const stringIdParam = z.object({ id: z.string().trim().min(1, "Invalid id") });

/** For PATCH bodies: reject `{}` so an update always changes something. */
export const atLeastOne = <T extends z.ZodType<Record<string, unknown>>>(schema: T) =>
  schema.refine((data) => Object.values(data).some((v) => v !== undefined), {
    message: "Send at least one field to update",
  });
