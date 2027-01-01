import { and, asc, desc, eq, ilike, or, sql, type SQL } from "drizzle-orm";
import { db } from "../../../db";
import { departments, designations, employees, users } from "../../../db/schema";
import { getOffset } from "../../../shared/utils/pagination";
import type { ListEmployeeQuery } from "./employee.validation";

type EmployeeInsert = typeof employees.$inferInsert;

const columns = {
  employeeId: employees.employeeId,
  phone: employees.phone,
  image: employees.image,
  gender: employees.gender,
  dateOfBirth: employees.dateOfBirth,
  address: employees.address,
  nid: employees.nid,
  isActive: employees.isActive,
  joiningDate: employees.joiningDate,
  salary: employees.salary,
  createdAt: employees.createdAt,
  updatedAt: employees.updatedAt,
  user: { userId: users.userId, name: users.name, email: users.email },
  // left joins: drizzle returns null for the whole object when there is no match
  designation: { designationId: designations.designationId, name: designations.name },
  department: { departmentId: departments.departmentId, name: departments.name },
};

const baseQuery = () =>
  db
    .select(columns)
    .from(employees)
    .innerJoin(users, eq(employees.user, users.userId))
    .leftJoin(designations, eq(employees.designation, designations.designationId))
    .leftJoin(departments, eq(employees.department, departments.departmentId));

const buildWhere = (query: ListEmployeeQuery) => {
  const filters: SQL[] = [];
  if (query.search) {
    const term = `%${query.search}%`;
    filters.push(
      or(ilike(users.name, term), ilike(users.email, term), ilike(sql`${employees.phone}::text`, term))!,
    );
  }
  if (query.department !== undefined) filters.push(eq(employees.department, query.department));
  if (query.designation !== undefined) filters.push(eq(employees.designation, query.designation));
  if (query.isActive !== undefined) filters.push(eq(employees.isActive, query.isActive));
  return and(...filters);
};

export const employeeRepository = {
  async findMany(query: ListEmployeeQuery) {
    const where = buildWhere(query);
    const [rows, [count]] = await Promise.all([
      baseQuery()
        .where(where)
        .orderBy(query.sortOrder === "asc" ? asc(employees.joiningDate) : desc(employees.joiningDate))
        .limit(query.limit)
        .offset(getOffset(query)),
      // the search looks at users columns, so the count needs the same join
      db
        .select({ total: sql<number>`count(*)::int` })
        .from(employees)
        .innerJoin(users, eq(employees.user, users.userId))
        .where(where),
    ]);
    return { rows, total: count?.total ?? 0 };
  },

  async findById(employeeId: string) {
    const [row] = await baseQuery().where(eq(employees.employeeId, employeeId)).limit(1);
    return row;
  },

  async findByUserId(userId: string) {
    const [row] = await baseQuery().where(eq(employees.user, userId)).limit(1);
    return row;
  },

  async create(data: EmployeeInsert) {
    const [row] = await db.insert(employees).values(data).returning({ employeeId: employees.employeeId });
    return row!;
  },

  async update(employeeId: string, data: Partial<EmployeeInsert>) {
    const [row] = await db
      .update(employees)
      .set(data)
      .where(eq(employees.employeeId, employeeId))
      .returning({ employeeId: employees.employeeId });
    return row;
  },

  async remove(employeeId: string) {
    const [row] = await db
      .delete(employees)
      .where(eq(employees.employeeId, employeeId))
      .returning({ employeeId: employees.employeeId });
    return row;
  },
};
