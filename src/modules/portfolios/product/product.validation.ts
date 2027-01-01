import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import {
  intId,
  list,
  objectError,
  shortText,
  updateSchemaOf,
  url,
  uuid,
} from "../../../shared/utils/validation";

export const createProductSchema = z.object(
  {
    name: shortText("Name"),
    thumbnail: url("Thumbnail"),
    portfolioId: intId("Portfolio").nullish(),
    /** Replaces the product's company links when sent. */
    companyIds: list("Companies", uuid("Company")).optional(),
  },
  objectError(),
);

export const updateProductSchema = updateSchemaOf(createProductSchema);

export const listProductQuerySchema = paginationQuerySchema.extend({
  portfolioId: intId("portfolioId").optional(),
});

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
export type ListProductQuery = z.infer<typeof listProductQuerySchema>;
