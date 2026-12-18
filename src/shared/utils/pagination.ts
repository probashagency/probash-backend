import { z } from "zod";

/** ?page=1&limit=10&search=foo&sortOrder=desc */
export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().min(1).optional(),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
});

export type PaginationQuery = z.infer<typeof paginationQuerySchema>;

export type PaginationMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export const getOffset = ({ page, limit }: { page: number; limit: number }) => (page - 1) * limit;

export const buildMeta = (
  { page, limit }: { page: number; limit: number },
  total: number,
): PaginationMeta => ({
  page,
  limit,
  total,
  totalPages: Math.max(1, Math.ceil(total / limit)),
});

export type Paginated<T> = { data: T[]; meta: PaginationMeta };
