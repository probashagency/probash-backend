import { AppError } from "../../../shared/errors/AppError";
import { buildMeta } from "../../../shared/utils/pagination";
import { compact } from "../../../shared/utils/validation";
import { reviewRepository } from "./review.repository";
import type { CreateReviewInput, ListReviewQuery, UpdateReviewInput } from "./review.validation";

export const reviewService = {
  async list(query: ListReviewQuery, canSeeAll = false) {
    // Visitors only see published records; staff can filter freely.
    const q = canSeeAll ? query : { ...query, hidden: false };
    const { rows, total } = await reviewRepository.findMany(q);
    return { data: rows, meta: buildMeta(q, total) };
  },

  async getById(id: string, canSeeAll = false) {
    const row = await reviewRepository.findById(id);
    if (!row || (!canSeeAll && row.hidden !== false)) throw AppError.notFound("Review");
    return row;
  },

  async create(input: CreateReviewInput) {
    return reviewRepository.create(input);
  },

  async update(id: string, input: UpdateReviewInput) {
    const row = await reviewRepository.update(id, compact(input));
    if (!row) throw AppError.notFound("Review");
    return row;
  },

  async remove(id: string) {
    const row = await reviewRepository.remove(id);
    if (!row) throw AppError.notFound("Review");
    return row;
  },
};
