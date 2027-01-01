import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import {
  booleanQuery,
  intId,
  isActive,
  list,
  longText,
  objectError,
  optionalLongText,
  optionalShortText,
  phoneNumber,
  shortText,
  slug,
  updateSchemaOf,
} from "../../../shared/utils/validation";
import { createSeoSchema } from "../seo/seo.validation";

export const createServiceSchema = z.object(
  {
    name: shortText("Name"),
    slug,
    category: intId("Category").nullish(),
    isActive,
    tagline: optionalShortText("Tagline"),
    icon: optionalLongText("Icon"),
    whatsapp: phoneNumber("WhatsApp number").nullish(),
    /** Replaces the service's department links when sent. */
    departmentIds: list("Departments", intId("Department")).optional(),
  },
  objectError(),
);

export const updateServiceSchema = updateSchemaOf(createServiceSchema);

// ---------- service details page ----------

/** Heading fields every section of the details page has. */
const heading = (section: string) => ({
  badge: optionalLongText(`${section} badge`),
  title: longText(`${section} title`),
  subtext: longText(`${section} subtext`),
});

/** A list of { icon, title, subtext } cards, e.g. benefits or process steps. */
const cards = (label: string, item: string) =>
  list(
    label,
    z.object(
      {
        icon: longText(`${item} icon`),
        title: longText(`${item} title`),
        subtext: longText(`${item} subtext`),
      },
      objectError(item),
    ),
  ).min(1, `${label} must have at least one item`);

const heroSchema = z.object(
  {
    ...heading("Hero"),
    cta_text: optionalLongText("Hero CTA text"),
    cta_label: optionalLongText("Hero CTA label"),
    wp_cta_text: optionalLongText("Hero WhatsApp CTA text"),
    wp_cta_label: optionalLongText("Hero WhatsApp CTA label"),
    features: list("Hero features", longText("Hero feature")).nullish(),
    stats: list(
      "Hero stats",
      z.object(
        {
          icon: longText("Hero stat icon"),
          label: longText("Hero stat label"),
          value: longText("Hero stat value"),
        },
        objectError("Hero stat"),
      ),
    ).min(1, "Hero stats must have at least one item"),
  },
  objectError("Hero section"),
);

/**
 * PUT /services/:id/details: creates the details page the first time, replaces it after.
 * Keep the sections in sync with the types in db/schema/contents/services/service-details.ts.
 */
export const upsertServiceDetailsSchema = z.object(
  {
    seo: createSeoSchema,
    hero: heroSchema,
    overview: z.object(
      { ...heading("Overview"), img_url: longText("Overview image URL") },
      objectError("Overview section"),
    ),
    benefits: z.object(
      { ...heading("Benefits"), points: cards("Benefits points", "Benefits point") },
      objectError("Benefits section"),
    ),
    package: z.object(heading("Package"), objectError("Package section")),
    comparison: z
      .object({ ...heading("Comparison"), table: longText("Comparison table") }, objectError("Comparison section"))
      .nullish(),
    workingProcess: z.object(
      { ...heading("Working process"), steps: cards("Working process steps", "Working process step") },
      objectError("Working process section"),
    ),
    whyChoose: z.object(
      {
        ...heading("Why choose"),
        img_url: longText("Why choose image URL"),
        points: cards("Why choose points", "Why choose point"),
      },
      objectError("Why choose section"),
    ),
    portfolio: z.object(heading("Portfolio"), objectError("Portfolio section")),
    team: z.object(heading("Team"), objectError("Team section")),
    faqs: z.object(heading("FAQs"), objectError("FAQs section")),
  },
  objectError(),
);

export const listServiceQuerySchema = paginationQuerySchema.extend({
  category: intId("category").optional(),
  department: intId("department").optional(),
  isActive: booleanQuery("isActive").optional(),
});

export type CreateServiceInput = z.infer<typeof createServiceSchema>;
export type UpdateServiceInput = z.infer<typeof updateServiceSchema>;
export type UpsertServiceDetailsInput = z.infer<typeof upsertServiceDetailsSchema>;
export type ListServiceQuery = z.infer<typeof listServiceQuerySchema>;
