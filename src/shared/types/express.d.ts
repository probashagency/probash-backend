import type { JwtPayload } from "../utils/jwt";

declare global {
  namespace Express {
    interface Request {
      /** Set by the authenticate / optionalAuth middleware. */
      user?: JwtPayload;
    }
  }
}

export {};
