import { z } from "zod";
import { integer, longText } from "./validation";

export const limitQuery = (max = 100, defaultLimit = 10) => integer("limit", { min: 1, max }).default(defaultLimit);
export const sortOrderQuery = (defaultOrder: "asc" | "desc" = "desc") =>
  z.enum(["asc", "desc"], { error: "sortOrder must be asc or desc" }).default(defaultOrder);

/** ?page=1&limit=10&search=foo&sortOrder=desc */
export const paginationQuerySchema = z.object({
  page: integer("page", { min: 1 }).default(1),
  limit: limitQuery(),
  search: longText("search").optional(),
  sortOrder: sortOrderQuery(),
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
