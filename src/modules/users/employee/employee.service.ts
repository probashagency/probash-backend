import { AppError } from "../../../shared/errors/AppError";
import { buildMeta } from "../../../shared/utils/pagination";
import { compact } from "../../../shared/utils/validation";
import { employeeRepository } from "./employee.repository";
import type { CreateEmployeeInput, ListEmployeeQuery, UpdateEmployeeInput } from "./employee.validation";

export const employeeService = {
  async list(query: ListEmployeeQuery) {
    const { rows, total } = await employeeRepository.findMany(query);
    return { data: rows, meta: buildMeta(query, total) };
  },

  async getById(id: string) {
    const employee = await employeeRepository.findById(id);
    if (!employee) throw AppError.notFound("Employee");
    return employee;
  },

  /** The signed-in user's own employee profile. */
  async getMine(userId: string) {
    const employee = await employeeRepository.findByUserId(userId);
    if (!employee) throw AppError.notFound("Employee profile");
    return employee;
  },

  async create(input: CreateEmployeeInput) {
    if (await employeeRepository.findByUserId(input.user)) {
      throw AppError.conflict("This user already has an employee profile");
    }
    // Missing user / designation / department ids are reported as 409 by the error handler (FK).
    const { employeeId } = await employeeRepository.create(input);
    return this.getById(employeeId);
  },

  async update(id: string, input: UpdateEmployeeInput) {
    const row = await employeeRepository.update(id, compact(input));
    if (!row) throw AppError.notFound("Employee");
    return this.getById(id);
  },

  async remove(id: string) {
    const employee = await this.getById(id);
    await employeeRepository.remove(id);
    return employee;
  },
};
