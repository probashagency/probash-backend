import { bigint, integer, pgTable, text, uuid, varchar } from "drizzle-orm/pg-core";
import { users } from "./users";
import { isActive, timestamps, ts } from "../utils";
import { departments } from "./department";
import { designations } from "./designation";

export const employees = pgTable("employees", {
  employeeId: uuid("employee_id").primaryKey().defaultRandom(),
  user: uuid("user")
    .notNull()
    .unique()
    .references(() => users.userId, { onUpdate: "cascade", onDelete: "cascade" }),
  phone: bigint("phone", { mode: "number" }).notNull(),
  image: varchar("image", { length: 255 }),
  gender: varchar("gender", { length: 255, enum: ["male", "female", "others"] }),
  dateOfBirth: ts("date_of_birth"),
  address: text("address").notNull(),
  nid: bigint("nid", { mode: "number" }).notNull().unique(),
  isActive: isActive(),
  joiningDate: ts("joining_date").notNull(),
  designation: integer("designation").references(() => designations.designationId, {
    onUpdate: "cascade",
    onDelete: "restrict",
  }),
  department: integer("department").references(() => departments.departmentId, {
    onUpdate: "cascade",
    onDelete: "restrict",
  }),
  salary: integer("salary").notNull(),
  ...timestamps,
});

export type TEmployee = typeof employees.$inferSelect;