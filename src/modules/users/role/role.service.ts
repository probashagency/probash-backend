import { AppError } from "../../../shared/errors/AppError";
import { buildMeta } from "../../../shared/utils/pagination";
import { compact } from "../../../shared/utils/validation";
import { roleRepository } from "./role.repository";
import type { CreateRoleInput, ListRolesQuery, UpdateRoleInput } from "./role.validation";

export const roleService = {
  async list(query: ListRolesQuery) {
    const { rows, total } = await roleRepository.findMany(query);
    return { data: rows, meta: buildMeta(query, total) };
  },

  async getById(id: number) {
    const role = await roleRepository.findById(id);
    if (!role) throw AppError.notFound("Role");
    return role;
  },

  async create(input: CreateRoleInput) {
    if (await roleRepository.findByName(input.name)) {
      throw AppError.conflict(`Role "${input.name}" already exists`);
    }
    return roleRepository.create(input);
  },

  async update(id: number, input: UpdateRoleInput) {
    const role = await roleRepository.update(id, compact(input));
    if (!role) throw AppError.notFound("Role");
    return role;
  },

  /** Fails with 409 while users still have this role (FK is ON DELETE RESTRICT). */
  async remove(id: number) {
    const role = await roleRepository.remove(id);
    if (!role) throw AppError.notFound("Role");
    return role;
  },
};
