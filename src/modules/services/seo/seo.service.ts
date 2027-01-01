import { AppError } from "../../../shared/errors/AppError";
import { buildMeta } from "../../../shared/utils/pagination";
import { compact } from "../../../shared/utils/validation";
import { seoRepository } from "./seo.repository";
import type { CreateSeoInput, ListSeoQuery, UpdateSeoInput } from "./seo.validation";

export const seoService = {
  async list(query: ListSeoQuery) {
    const { rows, total } = await seoRepository.findMany(query);
    return { data: rows, meta: buildMeta(query, total) };
  },

  async getById(id: string) {
    const row = await seoRepository.findById(id);
    if (!row) throw AppError.notFound("SEO metadata");
    return row;
  },

  async getByPageKey(value: string) {
    const row = await seoRepository.findByPageKey(value);
    if (!row) throw AppError.notFound("SEO metadata");
    return row;
  },

  async create(input: CreateSeoInput) {
    return seoRepository.create(input);
  },

  async update(id: string, input: UpdateSeoInput) {
    const row = await seoRepository.update(id, compact(input));
    if (!row) throw AppError.notFound("SEO metadata");
    return row;
  },

  async remove(id: string) {
    const row = await seoRepository.remove(id);
    if (!row) throw AppError.notFound("SEO metadata");
    return row;
  },
};
