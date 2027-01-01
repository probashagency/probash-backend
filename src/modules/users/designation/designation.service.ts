import { AppError } from "../../../shared/errors/AppError";
import { buildMeta } from "../../../shared/utils/pagination";
import { compact } from "../../../shared/utils/validation";
import { designationRepository } from "./designation.repository";
import type { CreateDesignationInput, ListDesignationQuery, UpdateDesignationInput } from "./designation.validation";

export const designationService = {
  async list(query: ListDesignationQuery) {
    const { rows, total } = await designationRepository.findMany(query);
    return { data: rows, meta: buildMeta(query, total) };
  },

  async getById(id: number) {
    const row = await designationRepository.findById(id);
    if (!row) throw AppError.notFound("Designation");
    return row;
  },

  async create(input: CreateDesignationInput) {
    return designationRepository.create(input);
  },

  async update(id: number, input: UpdateDesignationInput) {
    const row = await designationRepository.update(id, compact(input));
    if (!row) throw AppError.notFound("Designation");
    return row;
  },

  async remove(id: number) {
    const row = await designationRepository.remove(id);
    if (!row) throw AppError.notFound("Designation");
    return row;
  },
};
