import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import { atLeastOne, booleanQuery, jsonValue, optionalShortText, url } from "../../../shared/utils/validation";

/** Shape follows a Google reviews export, so the id comes from the source. */
export const createReviewSchema = z.object({
  reviewId: z.string().trim().min(1).max(255),
  name: optionalShortText,
  photoUrl: url.nullish(),
  stars: z.coerce.number().int().min(1).max(5).nullish(),
  text: z.string().trim().max(255).nullish(),
  publishedAt: optionalShortText,
  reviewUrl: url.nullish(),
  reviewerUrl: url.nullish(),
  reviewerNumberOfReviews: z.coerce.number().int().nonnegative().nullish(),
  isLocalGuide: z.boolean().nullish(),
  likesCount: z.coerce.number().int().nonnegative().optional(),
  ownerReply: jsonValue.nullish(),
  imageUrls: z.array(url).nullish(),
  hidden: z.boolean().optional(),
});

export const updateReviewSchema = atLeastOne(createReviewSchema.omit({ reviewId: true }).partial());

export const listReviewQuerySchema = paginationQuerySchema.extend({
  hidden: booleanQuery.optional(),
  minStars: z.coerce.number().int().min(1).max(5).optional(),
});

export type CreateReviewInput = z.infer<typeof createReviewSchema>;
export type UpdateReviewInput = z.infer<typeof updateReviewSchema>;
export type ListReviewQuery = z.infer<typeof listReviewQuerySchema>;
