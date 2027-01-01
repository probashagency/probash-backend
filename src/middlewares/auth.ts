import type { NextFunction, Request, Response } from "express";
import { STAFF } from "../shared/constants/roles";
import { AppError } from "../shared/errors/AppError";
import { verifyAccessToken } from "../shared/utils/jwt";

const readToken = (req: Request) => {
  const header = req.headers.authorization;
  if (header?.startsWith("Bearer ")) return header.slice(7);
  return undefined;
};

/** Requires a valid access token: `Authorization: Bearer <token>`. */
export const authenticate = (req: Request, _res: Response, next: NextFunction) => {
  const token = readToken(req);
  if (!token) throw AppError.unauthorized("Access token missing");
  const { sub, email, role, roleId } = verifyAccessToken(token);
  req.user = { sub, email, role, roleId };
  next();
};

/** Sets req.user when a valid token is sent, but lets anonymous requests through. */
export const optionalAuth = (req: Request, _res: Response, next: NextFunction) => {
  const token = readToken(req);
  if (token) {
    try {
      const { sub, email, role, roleId } = verifyAccessToken(token);
      req.user = { sub, email, role, roleId };
    } catch {
      // an invalid token on a public route is treated as anonymous
    }
  }
  next();
};

/** Use after authenticate. */
export const authorize =
  (...allowed: readonly string[]) =>
  (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) throw AppError.unauthorized();
    if (!allowed.includes(req.user.role)) throw AppError.forbidden();
    next();
  };

/** True when the caller may see inactive / hidden records. */
export const isStaff = (req: Request) =>
  !!req.user && (STAFF as readonly string[]).includes(req.user.role);
