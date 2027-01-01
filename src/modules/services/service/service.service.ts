import { db } from "../../../db";
import { AppError } from "../../../shared/errors/AppError";
import { buildMeta } from "../../../shared/utils/pagination";
import { compact } from "../../../shared/utils/validation";
import { serviceRepository } from "./service.repository";
import type {
  CreateServiceInput,
  ListServiceQuery,
  UpdateServiceInput,
  UpsertServiceDetailsInput,
} from "./service.validation";

const assertSlugFree = async (slug: string, exceptServiceId?: string) => {
  if (await serviceRepository.slugTaken(slug, exceptServiceId)) {
    throw AppError.conflict(`Slug "${slug}" is already used by another service`);
  }
};

export const serviceService = {
  async list(query: ListServiceQuery, canSeeAll = false) {
    const q = canSeeAll ? query : { ...query, isActive: true };
    const { rows, total } = await serviceRepository.findMany(q);
    return { data: rows, meta: buildMeta(q, total) };
  },

  async getById(id: string, canSeeAll = false) {
    const service = await serviceRepository.findFullById(id);
    if (!service || (!canSeeAll && !service.isActive)) throw AppError.notFound("Service");
    return service;
  },

  /** Everything the public service page needs in one call. */
  async getBySlug(slug: string, canSeeAll = false) {
    const service = await serviceRepository.findFullBySlug(slug);
    if (!service || (!canSeeAll && !service.isActive)) throw AppError.notFound("Service");
    return service;
  },

  async create({ departmentIds, ...input }: CreateServiceInput) {
    await assertSlugFree(input.slug);
    const { serviceId } = await db.transaction(async (tx) => {
      const service = await serviceRepository.create(input, tx);
      if (departmentIds) await serviceRepository.replaceDepartments(service.serviceId, departmentIds, tx);
      return service;
    });
    return this.getById(serviceId, true);
  },

  async update(id: string, { departmentIds, ...input }: UpdateServiceInput) {
    if (input.slug) await assertSlugFree(input.slug, id);
    await db.transaction(async (tx) => {
      const service = await serviceRepository.update(id, compact(input), tx);
      if (!service) throw AppError.notFound("Service");
      if (departmentIds) await serviceRepository.replaceDepartments(id, departmentIds, tx);
    });
    return this.getById(id, true);
  },

  async upsertDetails(id: string, { seo, ...input }: UpsertServiceDetailsInput) {
    // PUT replaces the page, so a section left out is cleared instead of keeping its old value.
    const details = { ...input, comparison: input.comparison ?? null };
    await db.transaction(async (tx) => {
      if (!(await serviceRepository.findById(id, tx))) throw AppError.notFound("Service");
      const existing = await serviceRepository.findDetails(id, tx);
      if (existing) await serviceRepository.updateDetails(existing, seo, details, tx);
      else await serviceRepository.createDetails(id, seo, details, tx);
    });
    return this.getById(id, true);
  },

  /** Deletes the service, its details, packages and links, and the details' SEO row. */
  async remove(id: string) {
    return db.transaction(async (tx) => {
      const details = await serviceRepository.findDetails(id, tx);
      const service = await serviceRepository.remove(id, tx);
      if (!service) throw AppError.notFound("Service");
      if (details) await serviceRepository.removeSeo(details.seo, tx);
      return service;
    });
  },
};
