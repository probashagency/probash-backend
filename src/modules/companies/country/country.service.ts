import { AppError } from "../../../shared/errors/AppError";
import { buildMeta } from "../../../shared/utils/pagination";
import { compact } from "../../../shared/utils/validation";
import { countryRepository } from "./country.repository";
import type { CreateCountryInput, ListCountryQuery, UpdateCountryInput } from "./country.validation";

export const countryService = {
  async list(query: ListCountryQuery) {
    const { rows, total } = await countryRepository.findMany(query);
    return { data: rows, meta: buildMeta(query, total) };
  },

  async getById(id: number) {
    const row = await countryRepository.findById(id);
    if (!row) throw AppError.notFound("Country");
    return row;
  },

  async create(input: CreateCountryInput) {
    return countryRepository.create(input);
  },

  async update(id: number, input: UpdateCountryInput) {
    const row = await countryRepository.update(id, compact(input));
    if (!row) throw AppError.notFound("Country");
    return row;
  },

  async remove(id: number) {
    const row = await countryRepository.remove(id);
    if (!row) throw AppError.notFound("Country");
    return row;
  },
};
