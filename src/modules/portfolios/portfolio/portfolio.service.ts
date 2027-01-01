import { AppError } from "../../../shared/errors/AppError";
import { buildMeta } from "../../../shared/utils/pagination";
import { compact } from "../../../shared/utils/validation";
import { portfolioRepository } from "./portfolio.repository";
import type { CreatePortfolioInput, ListPortfolioQuery, UpdatePortfolioInput } from "./portfolio.validation";

export const portfolioService = {
  async list(query: ListPortfolioQuery) {
    const { rows, total } = await portfolioRepository.findMany(query);
    return { data: rows, meta: buildMeta(query, total) };
  },

  async getById(id: number) {
    const portfolio = await portfolioRepository.findById(id);
    if (!portfolio) throw AppError.notFound("Portfolio");
    return portfolio;
  },

  async create(input: CreatePortfolioInput) {
    const { portfolioId } = await portfolioRepository.create(input);
    return this.getById(portfolioId);
  },

  async update(id: number, input: UpdatePortfolioInput) {
    const row = await portfolioRepository.update(id, compact(input));
    if (!row) throw AppError.notFound("Portfolio");
    return this.getById(id);
  },

  async remove(id: number) {
    const row = await portfolioRepository.remove(id);
    if (!row) throw AppError.notFound("Portfolio");
    return row;
  },
};
