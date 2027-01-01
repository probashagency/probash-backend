import { ROLES } from "../../../shared/constants/roles";
import { AppError } from "../../../shared/errors/AppError";
import type { JwtPayload } from "../../../shared/utils/jwt";
import { buildMeta } from "../../../shared/utils/pagination";
import { hashPassword } from "../../../shared/utils/password";
import { compact } from "../../../shared/utils/validation";
import { roleRepository } from "../role/role.repository";
import { userRepository } from "./user.repository";
import type { CreateUserInput, ListUserQuery, UpdateUserInput } from "./user.validation";

/** Checks the role exists, and that only a super admin hands out the super admin role. */
const assertCanAssignRole = async (roleId: number, actor: JwtPayload) => {
  const role = await roleRepository.findById(roleId);
  if (!role) throw AppError.badRequest("Role does not exist", { role: "Role does not exist" });
  if (role.name === ROLES.SUPER_ADMIN && actor.role !== ROLES.SUPER_ADMIN) {
    throw AppError.forbidden("Only a super admin can assign the super admin role");
  }
};

/** Only a super admin may change or delete another super admin. */
const assertCanManage = (target: { role: { name: string } }, actor: JwtPayload) => {
  if (target.role.name === ROLES.SUPER_ADMIN && actor.role !== ROLES.SUPER_ADMIN) {
    throw AppError.forbidden("Only a super admin can manage a super admin account");
  }
};

const assertEmailFree = async (email: string, exceptUserId?: string) => {
  if (await userRepository.emailExists(email, exceptUserId)) {
    throw AppError.conflict("Email is already in use");
  }
};

export const userService = {
  async list(query: ListUserQuery) {
    const { rows, total } = await userRepository.findMany(query);
    return { data: rows, meta: buildMeta(query, total) };
  },

  async getById(id: string) {
    const user = await userRepository.findById(id);
    if (!user) throw AppError.notFound("User");
    return user;
  },

  async create(input: CreateUserInput, actor: JwtPayload) {
    await assertEmailFree(input.email);
    await assertCanAssignRole(input.role, actor);
    const { userId } = await userRepository.create({
      ...input,
      password: await hashPassword(input.password),
    });
    return this.getById(userId);
  },

  async update(id: string, input: UpdateUserInput, actor: JwtPayload) {
    assertCanManage(await this.getById(id), actor);
    if (input.email) await assertEmailFree(input.email, id);
    if (input.role !== undefined) await assertCanAssignRole(input.role, actor);
    if (id === actor.sub && input.isActive === false) {
      throw AppError.badRequest("You cannot disable your own account");
    }
    const row = await userRepository.update(id, compact(input));
    if (!row) throw AppError.notFound("User");
    return this.getById(id);
  },

  async resetPassword(id: string, password: string, actor: JwtPayload) {
    assertCanManage(await this.getById(id), actor);
    const row = await userRepository.update(id, { password: await hashPassword(password) });
    if (!row) throw AppError.notFound("User");
  },

  async remove(id: string, actor: JwtPayload) {
    if (id === actor.sub) throw AppError.badRequest("You cannot delete your own account");
    const user = await this.getById(id);
    assertCanManage(user, actor);
    await userRepository.remove(id);
    return user;
  },
};
