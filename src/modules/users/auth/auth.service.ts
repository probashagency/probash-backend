import { AppError } from "../../../shared/errors/AppError";
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  type JwtPayload,
} from "../../../shared/utils/jwt";
import { comparePassword, hashPassword } from "../../../shared/utils/password";
import { authRepository, type UserWithRole } from "./auth.repository";
import type { ChangePasswordInput, LoginInput } from "./auth.validation";

const toPublicUser = ({ password: _password, ...user }: UserWithRole) => user;

const issueTokens = (user: UserWithRole) => {
  const payload: JwtPayload = {
    sub: user.userId,
    email: user.email,
    role: user.role.name,
    roleId: user.role.roleId,
  };
  return { accessToken: signAccessToken(payload), refreshToken: signRefreshToken(payload) };
};

const assertCanSignIn = (user: UserWithRole) => {
  if (!user.isActive) throw AppError.forbidden("Your account is disabled");
  if (!user.role.isActive) throw AppError.forbidden("Your role is disabled");
};

export const authService = {
  async login({ email, password }: LoginInput) {
    const user = await authRepository.findByEmail(email);
    // Same message for unknown email and wrong password, so emails can't be probed.
    if (!user || !(await comparePassword(password, user.password))) {
      throw AppError.unauthorized("Invalid email or password");
    }
    assertCanSignIn(user);
    await authRepository.touchLastLogin(user.userId);
    return { user: toPublicUser(user), ...issueTokens(user) };
  },

  /** Re-reads the user so a disabled account or changed role takes effect on the next refresh. */
  async refresh(refreshToken: string | undefined) {
    if (!refreshToken) throw AppError.unauthorized("Refresh token missing");
    const { sub } = verifyRefreshToken(refreshToken);
    const user = await authRepository.findById(sub);
    if (!user) throw AppError.unauthorized("User no longer exists");
    assertCanSignIn(user);
    return { user: toPublicUser(user), ...issueTokens(user) };
  },

  async me(userId: string) {
    const user = await authRepository.findById(userId);
    if (!user) throw AppError.notFound("User");
    return toPublicUser(user);
  },

  async changePassword(userId: string, { currentPassword, newPassword }: ChangePasswordInput) {
    const user = await authRepository.findById(userId);
    if (!user) throw AppError.notFound("User");
    if (!(await comparePassword(currentPassword, user.password))) {
      throw AppError.badRequest("Current password is incorrect", {
        currentPassword: "Current password is incorrect",
      });
    }
    await authRepository.updatePassword(userId, await hashPassword(newPassword));
  },
};
