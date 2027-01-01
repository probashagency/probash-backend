import { z } from "zod";
import { limitQuery, paginationQuerySchema, sortOrderQuery } from "../../../shared/utils/pagination";
import {
  longText,
  objectError,
  optionalShortText,
  shortText,
  updateSchemaOf,
  uuid,
} from "../../../shared/utils/validation";

export const createFaqSchema = z.object(
  {
    question: shortText("Question"),
    answer: longText("Answer"),
    category: optionalShortText("Category"),
    /** service_id this FAQ belongs to; null for general FAQs */
    relatedTo: uuid("Related service").nullish(),
  },
  objectError(),
);

export const updateFaqSchema = updateSchemaOf(createFaqSchema);

export const listFaqQuerySchema = paginationQuerySchema.extend({
  category: longText("category").optional(),
  relatedTo: uuid("relatedTo").optional(),
  limit: limitQuery(100, 50),
  sortOrder: sortOrderQuery("asc"),
});

export type CreateFaqInput = z.infer<typeof createFaqSchema>;
export type UpdateFaqInput = z.infer<typeof updateFaqSchema>;
export type ListFaqQuery = z.infer<typeof listFaqQuerySchema>;
