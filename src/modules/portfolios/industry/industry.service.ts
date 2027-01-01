import { AppError } from "../../../shared/errors/AppError";
import { buildMeta } from "../../../shared/utils/pagination";
import { compact } from "../../../shared/utils/validation";
import { industryRepository } from "./industry.repository";
import type { CreateIndustryInput, ListIndustryQuery, UpdateIndustryInput } from "./industry.validation";

export const industryService = {
  async list(query: ListIndustryQuery) {
    const { rows, total } = await industryRepository.findMany(query);
    return { data: rows, meta: buildMeta(query, total) };
  },

  async getById(id: number) {
    const row = await industryRepository.findById(id);
    if (!row) throw AppError.notFound("Industry");
    return row;
  },

  async create(input: CreateIndustryInput) {
    return industryRepository.create(input);
  },

  async update(id: number, input: UpdateIndustryInput) {
    const row = await industryRepository.update(id, compact(input));
    if (!row) throw AppError.notFound("Industry");
    return row;
  },

  async remove(id: number) {
    const row = await industryRepository.remove(id);
    if (!row) throw AppError.notFound("Industry");
    return row;
  },
};
