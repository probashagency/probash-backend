import { z } from "zod";

/**
 * Reusable zod pieces shared by the module schemas.
 * Each field helper takes the label used in its error messages:
 * shortText("Title") -> "Title is required", "Title must be at most 255 characters".
 */

/** Largest value a Postgres INTEGER / SERIAL column can hold. */
const PG_INT_MAX = 2_147_483_647;

/** "X is required" when the value is missing, otherwise "X must be <expected>". */
export const fieldError = (label: string, expected: string) => (issue: { input?: unknown }) =>
  issue.input === undefined || issue.input === null || issue.input === ""
    ? `${label} is required`
    : `${label} must be ${expected}`;

/** Options for z.object(), so a missing or wrong-typed object gets a readable message. */
export const objectError = (label = "Request body") => ({ error: fieldError(label, "an object") });

// ---------- text ----------
const text = (label: string) => z.string({ error: fieldError(label, "text") }).trim();
const maxMessage = (label: string, max: number) => `${label} must be at most ${max} characters`;

/** Required text with no length limit, for TEXT columns. */
export const longText = (label: string) => text(label).min(1, { error: `${label} is required`, abort: true });
export const optionalLongText = (label: string) => text(label).nullish();

/** Required text for VARCHAR(255) columns. */
export const shortText = (label: string) => longText(label).max(255, maxMessage(label, 255));
export const optionalShortText = (label: string) => text(label).max(255, maxMessage(label, 255)).nullish();

/** File paths and links are stored as VARCHAR(255). Relative paths are allowed. */
export const url = shortText;
export const optionalUrl = optionalShortText;

export const slug = shortText("Slug").regex(
  /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
  "Slug must be lowercase words separated by hyphens",
);

export const email = (label = "Email") =>
  shortText(label).toLowerCase().pipe(z.email(`${label} must be a valid email address`));

// ---------- numbers ----------
/** Numeric strings -> number. Unlike z.coerce, null and "" are not turned into 0. */
const toNumber = (value: unknown) =>
  typeof value === "string" && value.trim() !== "" ? Number(value) : value;

export const integer = (label: string, { min = 0, max = PG_INT_MAX }: { min?: number; max?: number } = {}) =>
  z.preprocess(
    toNumber,
    z
      .number({ error: fieldError(label, "a number") })
      .int(`${label} must be a whole number`)
      .min(min, min === 0 ? `${label} cannot be negative` : `${label} must be at least ${min}`)
      .max(max, `${label} must be at most ${max}`),
  );

/** For BIGINT columns. */
export const bigInteger = (label: string, { min = 0 }: { min?: number } = {}) =>
  integer(label, { min, max: Number.MAX_SAFE_INTEGER });

/** Phone numbers are stored as BIGINT. Accepts "01712345678" or 8801712345678. */
export const phoneNumber = (label = "Phone number") => bigInteger(label, { min: 1 });

// ---------- ids ----------
export const intId = (label: string) =>
  z.preprocess(
    toNumber,
    z
      .number({ error: fieldError(label, "a valid id") })
      .int(`${label} must be a valid id`)
      .min(1, `${label} must be a valid id`)
      .max(PG_INT_MAX, `${label} must be a valid id`),
  );

export const uuid = (label: string) => z.uuid({ error: fieldError(label, "a valid id") });

export const uuidParam = z.object({ id: uuid("Id") });
export const intIdParam = z.object({ id: intId("Id") });
export const stringIdParam = z.object({ id: longText("Id") });
export const slugParam = z.object({ slug: longText("Slug") });

// ---------- other ----------
export const bool = (label: string) => z.boolean({ error: fieldError(label, "true or false") });

/** is_active columns default to true. Use updateSchemaOf() for the PATCH version. */
export const isActive = bool("isActive").default(true);

/** "true" / "false" query strings -> boolean. */
export const booleanQuery = (label: string) =>
  z.enum(["true", "false"], { error: fieldError(label, "true or false") }).transform((v) => v === "true");

/** ISO strings, timestamps or Dates. Unlike z.coerce.date(), null is not turned into 1970-01-01. */
export const date = (label: string) =>
  z.preprocess(
    (value) => (typeof value === "number" || (typeof value === "string" && value.trim() !== "") ? new Date(value) : value),
    z.date({ error: fieldError(label, "a valid date") }),
  );

export const list = <T extends z.ZodType>(label: string, item: T) =>
  z.array(item, { error: fieldError(label, "a list") });

/** Any JSON value, for JSONB columns. */
export const jsonValue: z.ZodType<import("../../db/schema").JsonValue> = z.lazy(() =>
  z.union(
    [z.string(), z.number(), z.boolean(), z.null(), z.array(jsonValue), z.record(z.string(), jsonValue)],
    { error: "Must be a valid JSON value" },
  ),
);

// ---------- updates ----------
/** Drop keys whose value is undefined, so a PATCH only touches the fields that were sent. */
export const compact = <T extends Record<string, unknown>>(obj: T) =>
  Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined)) as {
    [K in keyof T]?: Exclude<T[K], undefined>;
  };

/** For PATCH bodies: reject `{}` so an update always changes something. */
export const atLeastOne = <T extends z.ZodType<Record<string, unknown>>>(schema: T) =>
  schema.refine((data) => Object.values(data).some((v) => v !== undefined), {
    message: "Send at least one field to update",
  });

type UpdateShape<S extends z.ZodRawShape> = {
  [K in keyof S]: z.ZodOptional<S[K] extends z.ZodDefault<infer Inner> ? Inner : S[K]>;
};

/**
 * PATCH version of a create schema: every field optional, and defaults removed.
 * Don't use .partial() for this: zod still applies defaults to missing keys, so
 * updating only the title would also set isActive back to true.
 */
export const updateSchemaOf = <S extends z.ZodRawShape>(schema: z.ZodObject<S>) => {
  const shape = Object.fromEntries(
    Object.entries(schema.shape).map(([key, field]) => [
      key,
      z.optional(field instanceof z.ZodDefault ? field.unwrap() : field),
    ]),
  ) as unknown as UpdateShape<S>;
  return atLeastOne(z.object(shape, objectError()));
};
