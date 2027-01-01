import { db } from "../../../db";
import { AppError } from "../../../shared/errors/AppError";
import { buildMeta } from "../../../shared/utils/pagination";
import { compact } from "../../../shared/utils/validation";
import { companyRepository } from "./company.repository";
import type { CreateCompanyInput, ListCompanyQuery, UpdateCompanyInput } from "./company.validation";

export const companyService = {
  async list(query: ListCompanyQuery, canSeeAll = false) {
    const q = canSeeAll ? query : { ...query, isActive: true };
    const { rows, total } = await companyRepository.findMany(q);
    return { data: rows, meta: buildMeta(q, total) };
  },

  async getById(id: string, canSeeAll = false) {
    const company = await companyRepository.findById(id);
    if (!company || (!canSeeAll && !company.isActive)) throw AppError.notFound("Company");
    // visitors don't need the client list's contact details
    if (!canSeeAll) return { ...company, clients: company.clients.map(({ clientId, name }) => ({ clientId, name })) };
    return company;
  },

  async create({ clientIds, ...input }: CreateCompanyInput) {
    const { companyId } = await db.transaction(async (tx) => {
      const company = await companyRepository.create(input, tx);
      if (clientIds) await companyRepository.replaceClients(company.companyId, clientIds, tx);
      return company;
    });
    return this.getById(companyId, true);
  },

  async update(id: string, { clientIds, ...input }: UpdateCompanyInput) {
    await db.transaction(async (tx) => {
      const company = await companyRepository.update(id, compact(input), tx);
      if (!company) throw AppError.notFound("Company");
      if (clientIds) await companyRepository.replaceClients(id, clientIds, tx);
    });
    return this.getById(id, true);
  },

  async remove(id: string) {
    const company = await companyRepository.remove(id);
    if (!company) throw AppError.notFound("Company");
    return company;
  },
};
