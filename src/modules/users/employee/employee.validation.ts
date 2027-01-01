import { z } from "zod";
import { paginationQuerySchema } from "../../../shared/utils/pagination";
import {
  bigInteger,
  booleanQuery,
  date,
  integer,
  intId,
  isActive,
  longText,
  objectError,
  optionalUrl,
  phoneNumber,
  updateSchemaOf,
  uuid,
} from "../../../shared/utils/validation";

export const createEmployeeSchema = z.object(
  {
    /** user_id of an existing user; each user can have one employee profile */
    user: uuid("User"),
    phone: phoneNumber(),
    image: optionalUrl("Image"),
    gender: z.enum(["male", "female", "others"], { error: "Gender must be male, female or others" }).nullish(),
    dateOfBirth: date("Date of birth").nullish(),
    address: longText("Address"),
    nid: bigInteger("NID", { min: 1 }),
    isActive,
    joiningDate: date("Joining date"),
    designation: intId("Designation").nullish(),
    department: intId("Department").nullish(),
    salary: integer("Salary"),
  },
  objectError(),
);

export const updateEmployeeSchema = updateSchemaOf(createEmployeeSchema.omit({ user: true }));

export const listEmployeeQuerySchema = paginationQuerySchema.extend({
  department: intId("department").optional(),
  designation: intId("designation").optional(),
  isActive: booleanQuery("isActive").optional(),
});

export type CreateEmployeeInput = z.infer<typeof createEmployeeSchema>;
export type UpdateEmployeeInput = z.infer<typeof updateEmployeeSchema>;
export type ListEmployeeQuery = z.infer<typeof listEmployeeQuerySchema>;
