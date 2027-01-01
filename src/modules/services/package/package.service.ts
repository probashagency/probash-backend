import { AppError } from "../../../shared/errors/AppError";
import { buildMeta } from "../../../shared/utils/pagination";
import { compact } from "../../../shared/utils/validation";
import { packageRepository } from "./package.repository";
import type { CreatePackageInput, ListPackageQuery, UpdatePackageInput } from "./package.validation";

export const packageService = {
  async list(query: ListPackageQuery) {
    const { rows, total } = await packageRepository.findMany(query);
    return { data: rows, meta: buildMeta(query, total) };
  },

  async getById(id: number) {
    const row = await packageRepository.findById(id);
    if (!row) throw AppError.notFound("Package");
    return row;
  },

  async create(input: CreatePackageInput) {
    return packageRepository.create(input);
  },

  async update(id: number, input: UpdatePackageInput) {
    const row = await packageRepository.update(id, compact(input));
    if (!row) throw AppError.notFound("Package");
    return row;
  },

  async remove(id: number) {
    const row = await packageRepository.remove(id);
    if (!row) throw AppError.notFound("Package");
    return row;
  },
};
