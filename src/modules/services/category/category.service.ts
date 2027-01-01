import { AppError } from "../../../shared/errors/AppError";
import { buildMeta } from "../../../shared/utils/pagination";
import { compact } from "../../../shared/utils/validation";
import { categoryRepository } from "./category.repository";
import type { CreateCategoryInput, ListCategoryQuery, UpdateCategoryInput } from "./category.validation";

export const categoryService = {
  async list(query: ListCategoryQuery, canSeeAll = false) {
    // Visitors only see published records; staff can filter freely.
    const q = canSeeAll ? query : { ...query, isActive: true };
    const { rows, total } = await categoryRepository.findMany(q);
    return { data: rows, meta: buildMeta(q, total) };
  },

  async getById(id: number, canSeeAll = false) {
    const row = await categoryRepository.findById(id);
    if (!row || (!canSeeAll && row.isActive !== true)) throw AppError.notFound("Service category");
    return row;
  },

  async create(input: CreateCategoryInput) {
    return categoryRepository.create(input);
  },

  async update(id: number, input: UpdateCategoryInput) {
    const row = await categoryRepository.update(id, compact(input));
    if (!row) throw AppError.notFound("Service category");
    return row;
  },

  async remove(id: number) {
    const row = await categoryRepository.remove(id);
    if (!row) throw AppError.notFound("Service category");
    return row;
  },
};
