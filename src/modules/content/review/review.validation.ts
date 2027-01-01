import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import {
  bool,
  booleanQuery,
  integer,
  jsonValue,
  list,
  objectError,
  optionalShortText,
  optionalUrl,
  shortText,
  updateSchemaOf,
  url,
} from "../../../shared/utils/validation";

/** Shape follows a Google reviews export, so the id comes from the source. */
export const createReviewSchema = z.object(
  {
    reviewId: shortText("Review id"),
    name: optionalShortText("Name"),
    photoUrl: optionalUrl("Photo URL"),
    stars: integer("Stars", { min: 1, max: 5 }).nullish(),
    text: optionalShortText("Text"),
    publishedAt: optionalShortText("Published date"),
    reviewUrl: optionalUrl("Review URL"),
    reviewerUrl: optionalUrl("Reviewer URL"),
    reviewerNumberOfReviews: integer("Reviewer's number of reviews").nullish(),
    isLocalGuide: bool("isLocalGuide").nullable().default(false),
    likesCount: integer("Likes count").default(0),
    ownerReply: jsonValue.nullish(),
    imageUrls: list("Image URLs", url("Image URL")).nullish(),
    hidden: bool("hidden").default(false),
  },
  objectError(),
);

export const updateReviewSchema = updateSchemaOf(createReviewSchema.omit({ reviewId: true }));

export const listReviewQuerySchema = paginationQuerySchema.extend({
  hidden: booleanQuery("hidden").optional(),
  minStars: integer("minStars", { min: 1, max: 5 }).optional(),
});

export type CreateReviewInput = z.infer<typeof createReviewSchema>;
export type UpdateReviewInput = z.infer<typeof updateReviewSchema>;
export type ListReviewQuery = z.infer<typeof listReviewQuerySchema>;
