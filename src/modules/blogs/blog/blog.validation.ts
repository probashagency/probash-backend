import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import {
  booleanQuery,
  intId,
  isActive,
  list,
  longText,
  objectError,
  shortText,
  slug,
  updateSchemaOf,
  url,
  uuid,
} from "../../../shared/utils/validation";
import { createSeoSchema, updateSeoSchema } from "../../services/seo/seo.validation";

export const createBlogSchema = z.object(
  {
    title: shortText("Title"),
    slug,
    content: longText("Content"),
    thumbnail: url("Thumbnail"),
    isActive,
    tags: list("Tags", shortText("Tag")).nullish(),
    author: intId("Author"),
    seo: createSeoSchema,
    serviceIds: list("Services", uuid("Service")).optional(),
  },
  objectError(),
);

export const updateBlogSchema = updateSchemaOf(createBlogSchema.extend({ seo: updateSeoSchema }));

export const listBlogQuerySchema = paginationQuerySchema.extend({
  author: intId("author").optional(),
  tag: longText("tag").optional(),
  serviceId: uuid("serviceId").optional(),
  isActive: booleanQuery("isActive").optional(),
});

export type CreateBlogInput = z.infer<typeof createBlogSchema>;
export type UpdateBlogInput = z.infer<typeof updateBlogSchema>;
export type ListBlogQuery = z.infer<typeof listBlogQuerySchema>;
