import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import { atLeastOne, shortText, url } from "../../../shared/utils/validation";

export const createPortfolioSchema = z.object({
  name: shortText,
  company: z.uuid(),
  thumbnail: url.min(1),
  serviceId: z.uuid(),
  industryId: z.coerce.number().int().positive(),
});

export const updatePortfolioSchema = atLeastOne(createPortfolioSchema.partial());

export const listPortfolioQuerySchema = paginationQuerySchema.extend({
  company: z.uuid().optional(),
  serviceId: z.uuid().optional(),
  industryId: z.coerce.number().int().positive().optional(),
});

export type CreatePortfolioInput = z.infer<typeof createPortfolioSchema>;
export type UpdatePortfolioInput = z.infer<typeof updatePortfolioSchema>;
export type ListPortfolioQuery = z.infer<typeof listPortfolioQuerySchema>;
