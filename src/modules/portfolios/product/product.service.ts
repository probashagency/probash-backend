import { db } from "../../../db";
import { AppError } from "../../../shared/errors/AppError";
import { buildMeta } from "../../../shared/utils/pagination";
import { compact } from "../../../shared/utils/validation";
import { productRepository } from "./product.repository";
import type { CreateProductInput, ListProductQuery, UpdateProductInput } from "./product.validation";

export const productService = {
  async list(query: ListProductQuery) {
    const { rows, total } = await productRepository.findMany(query);
    return { data: rows, meta: buildMeta(query, total) };
  },

  async getById(id: number) {
    const product = await productRepository.findById(id);
    if (!product) throw AppError.notFound("Product");
    return product;
  },

  async create({ companyIds, ...input }: CreateProductInput) {
    const { productId } = await db.transaction(async (tx) => {
      const product = await productRepository.create(input, tx);
      if (companyIds) await productRepository.replaceCompanies(product.productId, companyIds, tx);
      return product;
    });
    return this.getById(productId);
  },

  async update(id: number, { companyIds, ...input }: UpdateProductInput) {
    await db.transaction(async (tx) => {
      const product = await productRepository.update(id, compact(input), tx);
      if (!product) throw AppError.notFound("Product");
      if (companyIds) await productRepository.replaceCompanies(id, companyIds, tx);
    });
    return this.getById(id);
  },

  async remove(id: number) {
    const product = await productRepository.remove(id);
    if (!product) throw AppError.notFound("Product");
    return product;
  },
};
