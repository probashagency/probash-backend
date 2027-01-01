import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import { intId, objectError, shortText, updateSchemaOf, url, uuid } from "../../../shared/utils/validation";

export const createPortfolioSchema = z.object(
  {
    name: shortText("Name"),
    company: uuid("Company"),
    thumbnail: url("Thumbnail"),
    serviceId: uuid("Service"),
    industryId: intId("Industry"),
  },
  objectError(),
);

export const updatePortfolioSchema = updateSchemaOf(createPortfolioSchema);

export const listPortfolioQuerySchema = paginationQuerySchema.extend({
  company: uuid("company").optional(),
  serviceId: uuid("serviceId").optional(),
  industryId: intId("industryId").optional(),
});

export type CreatePortfolioInput = z.infer<typeof createPortfolioSchema>;
export type UpdatePortfolioInput = z.infer<typeof updatePortfolioSchema>;
export type ListPortfolioQuery = z.infer<typeof listPortfolioQuerySchema>;
