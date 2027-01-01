/**
 * Creates the default roles and the first super admin.
 * Safe to run again: existing roles and users are left alone.
 *
 *   SEED_ADMIN_EMAIL=you@example.com SEED_ADMIN_PASSWORD=Secret123 npm run db:seed
 * (or put the SEED_ADMIN_* values in .env)
 */
import { eq, sql } from "drizzle-orm";
import { z } from "zod";
import { db, pool } from "../db";
import { roles, users } from "../db/schema";
import { ROLES } from "../shared/constants/roles";
import { hashPassword } from "../shared/utils/password";
import { passwordRule } from "../modules/users/auth/auth.validation";

const DEFAULT_ROLES = [
  { name: ROLES.SUPER_ADMIN, description: "Full access, including roles" },
  { name: ROLES.ADMIN, description: "Manages users, HR data and content" },
  { name: ROLES.EDITOR, description: "Manages website content" },
  { name: ROLES.EMPLOYEE, description: "Can sign in and see their own profile" },
];

const adminEnv = z.object({
  SEED_ADMIN_EMAIL: z.email().toLowerCase(),
  SEED_ADMIN_PASSWORD: passwordRule,
  SEED_ADMIN_NAME: z.string().min(1).default("Super Admin"),
});

const main = async () => {
  await db.insert(roles).values(DEFAULT_ROLES).onConflictDoNothing({ target: roles.name });
  console.log("Roles ready:", DEFAULT_ROLES.map((r) => r.name).join(", "));

  const parsed = adminEnv.safeParse(process.env);
  if (!parsed.success) {
    console.log("Skipping the super admin: set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD to create one.");
    console.log(z.prettifyError(parsed.error));
    return;
  }
  const { SEED_ADMIN_EMAIL: email, SEED_ADMIN_PASSWORD: password, SEED_ADMIN_NAME: name } = parsed.data;

  const [existing] = await db
    .select({ userId: users.userId })
    .from(users)
    .where(eq(sql`lower(${users.email})`, email))
    .limit(1);
  if (existing) {
    console.log(`User ${email} already exists, leaving it unchanged.`);
    return;
  }

  const [superAdmin] = await db.select().from(roles).where(eq(roles.name, ROLES.SUPER_ADMIN)).limit(1);
  await db.insert(users).values({
    email,
    name,
    password: await hashPassword(password),
    role: superAdmin!.roleId,
    isVerified: true,
  });
  console.log(`Super admin ${email} created.`);
};

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
