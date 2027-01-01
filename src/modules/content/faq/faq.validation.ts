import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import { atLeastOne, optionalShortText, shortText } from "../../../shared/utils/validation";

export const createFaqSchema = z.object({
  question: shortText,
  answer: z.string().trim().min(1),
  category: optionalShortText,
  /** service_id this FAQ belongs to; null for general FAQs */
  relatedTo: z.uuid().nullish(),
});

export const updateFaqSchema = atLeastOne(createFaqSchema.partial());

export const listFaqQuerySchema = paginationQuerySchema.extend({
  category: z.string().trim().min(1).optional(),
  relatedTo: z.uuid().optional(),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  sortOrder: z.enum(["asc", "desc"]).default("asc"),
});

export type CreateFaqInput = z.infer<typeof createFaqSchema>;
export type UpdateFaqInput = z.infer<typeof updateFaqSchema>;
export type ListFaqQuery = z.infer<typeof listFaqQuerySchema>;
