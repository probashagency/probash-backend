import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import { atLeastOne, jsonValue, optionalShortText, shortText, url } from "../../../shared/utils/validation";

const money = z.coerce.number().int().nonnegative();

const packageBase = z
  .object({
    serviceId: z.uuid(),
    company: z.uuid(),
    name: shortText,
    badge: optionalShortText,
    thumbnail: url.min(1),
    newColumn: z.coerce.number().int(),
    minPrice: money,
    maxPrice: money.nullish(),
    currency: shortText,
    whatIncludes: z.array(shortText).min(1),
    deliveryDuration: shortText,
    revision: z.coerce.number().int().nonnegative().nullish(),
    bugSupport: optionalShortText,
    suitableFor: z.array(shortText).nullish(),
    projectDetails: jsonValue.nullish(),
    additionalAddOns: jsonValue.nullish(),
    sample: url.min(1),
  });

const checkPrices = (d: { minPrice?: number | undefined; maxPrice?: number | null | undefined }) =>
  d.maxPrice == null || d.minPrice === undefined || d.maxPrice >= d.minPrice;
const priceMessage = { path: ["maxPrice"], message: "maxPrice must be greater than or equal to minPrice" };

export const createPackageSchema = packageBase.refine(checkPrices, priceMessage);
export const updatePackageSchema = atLeastOne(packageBase.partial()).refine(checkPrices, priceMessage);

export const listPackageQuerySchema = paginationQuerySchema.extend({
  serviceId: z.uuid().optional(),
  company: z.uuid().optional(),
});

export type CreatePackageInput = z.infer<typeof createPackageSchema>;
export type UpdatePackageInput = z.infer<typeof updatePackageSchema>;
export type ListPackageQuery = z.infer<typeof listPackageQuerySchema>;
