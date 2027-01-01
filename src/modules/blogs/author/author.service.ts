import { AppError } from "../../../shared/errors/AppError";
import { buildMeta } from "../../../shared/utils/pagination";
import { compact } from "../../../shared/utils/validation";
import { authorRepository } from "./author.repository";
import type { CreateAuthorInput, ListAuthorQuery, UpdateAuthorInput } from "./author.validation";

export const authorService = {
  async list(query: ListAuthorQuery) {
    const { rows, total } = await authorRepository.findMany(query);
    return { data: rows, meta: buildMeta(query, total) };
  },

  async getById(id: number) {
    const row = await authorRepository.findById(id);
    if (!row) throw AppError.notFound("Author");
    return row;
  },

  async create(input: CreateAuthorInput) {
    return authorRepository.create(input);
  },

  async update(id: number, input: UpdateAuthorInput) {
    const row = await authorRepository.update(id, compact(input));
    if (!row) throw AppError.notFound("Author");
    return row;
  },

  async remove(id: number) {
    const row = await authorRepository.remove(id);
    if (!row) throw AppError.notFound("Author");
    return row;
  },
};
