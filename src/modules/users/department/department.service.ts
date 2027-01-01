import { AppError } from "../../../shared/errors/AppError";
import { buildMeta } from "../../../shared/utils/pagination";
import { compact } from "../../../shared/utils/validation";
import { departmentRepository } from "./department.repository";
import type { CreateDepartmentInput, ListDepartmentQuery, UpdateDepartmentInput } from "./department.validation";

export const departmentService = {
  async list(query: ListDepartmentQuery) {
    const { rows, total } = await departmentRepository.findMany(query);
    return { data: rows, meta: buildMeta(query, total) };
  },

  async getById(id: number) {
    const row = await departmentRepository.findById(id);
    if (!row) throw AppError.notFound("Department");
    return row;
  },

  async create(input: CreateDepartmentInput) {
    return departmentRepository.create(input);
  },

  async update(id: number, input: UpdateDepartmentInput) {
    const row = await departmentRepository.update(id, compact(input));
    if (!row) throw AppError.notFound("Department");
    return row;
  },

  async remove(id: number) {
    const row = await departmentRepository.remove(id);
    if (!row) throw AppError.notFound("Department");
    return row;
  },
};
