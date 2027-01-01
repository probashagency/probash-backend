import { AppError } from "../../../shared/errors/AppError";
import { buildMeta } from "../../../shared/utils/pagination";
import { compact } from "../../../shared/utils/validation";
import { faqRepository } from "./faq.repository";
import type { CreateFaqInput, ListFaqQuery, UpdateFaqInput } from "./faq.validation";

export const faqService = {
  async list(query: ListFaqQuery) {
    const { rows, total } = await faqRepository.findMany(query);
    return { data: rows, meta: buildMeta(query, total) };
  },

  async getById(id: number) {
    const row = await faqRepository.findById(id);
    if (!row) throw AppError.notFound("FAQ");
    return row;
  },

  async create(input: CreateFaqInput) {
    return faqRepository.create(input);
  },

  async update(id: number, input: UpdateFaqInput) {
    const row = await faqRepository.update(id, compact(input));
    if (!row) throw AppError.notFound("FAQ");
    return row;
  },

  async remove(id: number) {
    const row = await faqRepository.remove(id);
    if (!row) throw AppError.notFound("FAQ");
    return row;
  },
};
