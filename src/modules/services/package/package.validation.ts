import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import {
  bigInteger,
  integer,
  list,
  longText,
  objectError,
  optionalShortText,
  shortText,
  updateSchemaOf,
  url,
  uuid,
} from "../../../shared/utils/validation";

/** A list of { label, value } rows, e.g. [{ label: "Pages", value: "10" }]. */
const labelValueList = (label: string) =>
  list(
    label,
    z.object(
      {
        label: longText(`${label} label`),
        value: longText(`${label} value`),
      },
      objectError(`${label} item`),
    ),
  );

const packageBase = z.object(
  {
    serviceId: uuid("Service"),
    name: shortText("Name"),
    badge: optionalShortText("Badge"),
    thumbnail: url("Thumbnail"),
    minPrice: bigInteger("Minimum price"),
    maxPrice: bigInteger("Maximum price").nullish(),
    currency: shortText("Currency"),
    whatIncludes: list("What's included", shortText("Included item")).min(1, "Add at least one included item"),
    deliveryDuration: shortText("Delivery duration"),
    revision: integer("Revision").nullish(),
    bugSupport: optionalShortText("Bug support"),
    suitableFor: list("Suitable for", shortText("Suitable for item")).nullish(),
    projectDetails: labelValueList("Project details").nullish(),
    additionalAddOns: labelValueList("Additional add-ons").nullish(),
    sample: url("Sample"),
  },
  objectError(),
);

const checkPrices = (d: { minPrice?: number | undefined; maxPrice?: number | null | undefined }) =>
  d.maxPrice == null || d.minPrice === undefined || d.maxPrice >= d.minPrice;
const priceMessage = {
  path: ["maxPrice"],
  message: "Maximum price must be greater than or equal to the minimum price",
};

export const createPackageSchema = packageBase.refine(checkPrices, priceMessage);
export const updatePackageSchema = updateSchemaOf(packageBase).refine(checkPrices, priceMessage);

export const listPackageQuerySchema = paginationQuerySchema.extend({
  serviceId: uuid("serviceId").optional(),
});

export type CreatePackageInput = z.infer<typeof createPackageSchema>;
export type UpdatePackageInput = z.infer<typeof updatePackageSchema>;
export type ListPackageQuery = z.infer<typeof listPackageQuerySchema>;
