/** Role names as stored in the roles table. The seed script creates these. */
export const ROLES = {
  SUPER_ADMIN: "super_admin",
  ADMIN: "admin",
  EDITOR: "editor",
  EMPLOYEE: "employee",
} as const;

export type RoleName = (typeof ROLES)[keyof typeof ROLES];

/** Can manage users, roles and HR data. */
export const ADMINS = [ROLES.SUPER_ADMIN, ROLES.ADMIN] as const;
/** Can manage website content (services, blogs, portfolio, ...). */
export const STAFF = [ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.EDITOR] as const;
