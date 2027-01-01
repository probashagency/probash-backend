import type { CookieOptions, Request, Response } from "express";
import config from "../../../config";
import { sendResponse } from "../../../shared/utils/sendResponse";
import { changePasswordSchema, loginSchema } from "./auth.validation";
import { authService } from "./auth.service";

const REFRESH_COOKIE = "refreshToken";

/**
 * The refresh token lives in an httpOnly cookie scoped to /api/v1/auth, so JS can't read it.
 * The access token is returned in the body: keep it in Redux state (memory) and send it
 * as `Authorization: Bearer <token>`. On a 401, call POST /auth/refresh with
 * `credentials: "include"` to get a new one.
 */
const refreshCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: config.isProduction,
  // Frontend and API are on different sites in production, which needs "none" (+ secure).
  sameSite: config.isProduction ? "none" : "lax",
  path: "/api/v1/auth",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

export const authController = {
  async login(req: Request, res: Response) {
    const input = loginSchema.parse(req.body);
    const { refreshToken, ...result } = await authService.login(input);
    res.cookie(REFRESH_COOKIE, refreshToken, refreshCookieOptions);
    sendResponse(res, { message: "Logged in", data: result });
  },

  async refresh(req: Request, res: Response) {
    const { refreshToken, ...result } = await authService.refresh(req.cookies?.[REFRESH_COOKIE]);
    res.cookie(REFRESH_COOKIE, refreshToken, refreshCookieOptions);
    sendResponse(res, { message: "Token refreshed", data: result });
  },

  async logout(_req: Request, res: Response) {
    const { maxAge: _maxAge, ...clearOptions } = refreshCookieOptions;
    res.clearCookie(REFRESH_COOKIE, clearOptions);
    sendResponse(res, { message: "Logged out", data: null });
  },

  async me(req: Request, res: Response) {
    const user = await authService.me(req.user!.sub);
    sendResponse(res, { message: "Current user", data: user });
  },

  async changePassword(req: Request, res: Response) {
    const input = changePasswordSchema.parse(req.body);
    await authService.changePassword(req.user!.sub, input);
    sendResponse(res, { message: "Password changed", data: null });
  },
};
