import { and, asc, desc, eq, ilike, type SQL } from "drizzle-orm";
import { db } from "../../../db";
import { countries } from "../../../db/schema";
import { getOffset } from "../../../shared/utils/pagination";
import type { ListCountryQuery } from "./country.validation";

type CountryInsert = typeof countries.$inferInsert;

const buildWhere = (query: ListCountryQuery) => {
  const filters: SQL[] = [];
  if (query.search) filters.push(ilike(countries.name, `%${query.search}%`));
  return and(...filters);
};

export const countryRepository = {
  async findMany(query: ListCountryQuery) {
    const where = buildWhere(query);
    const [rows, total] = await Promise.all([
      db
        .select()
        .from(countries)
        .where(where)
        .orderBy(query.sortOrder === "asc" ? asc(countries.name) : desc(countries.name))
        .limit(query.limit)
        .offset(getOffset(query)),
      db.$count(countries, where),
    ]);
    return { rows, total };
  },

  async findById(id: number) {
    const [row] = await db.select().from(countries).where(eq(countries.countryId, id)).limit(1);
    return row;
  },

  async create(data: CountryInsert) {
    const [row] = await db.insert(countries).values(data).returning();
    return row!;
  },

  async update(id: number, data: Partial<CountryInsert>) {
    const [row] = await db.update(countries).set(data).where(eq(countries.countryId, id)).returning();
    return row;
  },

  async remove(id: number) {
    const [row] = await db.delete(countries).where(eq(countries.countryId, id)).returning();
    return row;
  },
};
