import jwt, { type SignOptions } from "jsonwebtoken";
import config from "../../config";

export type JwtPayload = {
  sub: string; // user_id
  email: string;
  role: string; // role name, e.g. "admin"
  roleId: number;
};

const sign = (payload: JwtPayload, secret: string, expiresIn: string) =>
  jwt.sign(payload, secret, { expiresIn: expiresIn as SignOptions["expiresIn"] & string });

export const signAccessToken = (payload: JwtPayload) =>
  sign(payload, config.jwt.accessSecret, config.jwt.accessExpiresIn);

export const signRefreshToken = (payload: JwtPayload) =>
  sign(payload, config.jwt.refreshSecret, config.jwt.refreshExpiresIn);

const verify = (token: string, secret: string) => {
  const decoded = jwt.verify(token, secret);
  if (typeof decoded === "string") throw new jwt.JsonWebTokenError("Invalid token payload");
  return decoded as jwt.JwtPayload & JwtPayload;
};

export const verifyAccessToken = (token: string) => verify(token, config.jwt.accessSecret);
export const verifyRefreshToken = (token: string) => verify(token, config.jwt.refreshSecret);
