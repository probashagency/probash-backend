import { AppError } from "../../../shared/errors/AppError";
import { buildMeta } from "../../../shared/utils/pagination";
import { compact } from "../../../shared/utils/validation";
import { clientRepository } from "./client.repository";
import type { CreateClientInput, ListClientQuery, UpdateClientInput } from "./client.validation";

export const clientService = {
  async list(query: ListClientQuery) {
    const { rows, total } = await clientRepository.findMany(query);
    return { data: rows, meta: buildMeta(query, total) };
  },

  async getById(id: string) {
    const row = await clientRepository.findById(id);
    if (!row) throw AppError.notFound("Client");
    return row;
  },

  async create(input: CreateClientInput) {
    return clientRepository.create(input);
  },

  async update(id: string, input: UpdateClientInput) {
    const row = await clientRepository.update(id, compact(input));
    if (!row) throw AppError.notFound("Client");
    return row;
  },

  async remove(id: string) {
    const row = await clientRepository.remove(id);
    if (!row) throw AppError.notFound("Client");
    return row;
  },
};
