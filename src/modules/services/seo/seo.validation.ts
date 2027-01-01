import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import {
  list,
  longText,
  objectError,
  optionalUrl,
  shortText,
  updateSchemaOf,
} from "../../../shared/utils/validation";

export const createSeoSchema = z.object(
  {
    metaTitle: shortText("Meta title"),
    metaDescription: longText("Meta description"),
    keywords: list("Keywords", shortText("Keyword")).nullish(),
    ogImage: optionalUrl("OG image"),
    /** Optional key for static pages, e.g. "home", "about", "contact". */
    pageKey: shortText("Page key").nullish(),
  },
  objectError("SEO metadata"),
);

export const updateSeoSchema = updateSchemaOf(createSeoSchema);

export const listSeoQuerySchema = paginationQuerySchema;

export const seoLookupParam = z.object({ pageKey: longText("Page key") });

export type CreateSeoInput = z.infer<typeof createSeoSchema>;
export type UpdateSeoInput = z.infer<typeof updateSeoSchema>;
export type ListSeoQuery = z.infer<typeof listSeoQuerySchema>;
