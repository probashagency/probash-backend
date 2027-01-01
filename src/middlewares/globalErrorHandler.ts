import type { ErrorRequestHandler, RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { ZodError } from "zod";
import config from "../config";
import { AppError } from "../shared/errors/AppError";

type PgError = { code?: string; detail?: string; constraint?: string };

/** Drizzle wraps driver errors (DrizzleQueryError); the Postgres error is on `cause`. */
const findPgError = (err: unknown): PgError | undefined => {
  let current: unknown = err;
  for (let i = 0; i < 3 && current && typeof current === "object"; i++) {
    const c = current as PgError & { cause?: unknown };
    if (typeof c.code === "string" && /^[0-9A-Z]{5}$/.test(c.code)) return c;
    current = c.cause;
  }
  return undefined;
};

export const notFoundHandler: RequestHandler = (req, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
};

/**
 * Error envelope: { success: false, message, errors? }
 * `errors` is a field -> messages map for validation errors, handy for form libraries.
 */
export const globalErrorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  let statusCode = 500;
  let message = "Something went wrong";
  let errors: unknown;

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
    errors = err.details;
  } else if (err instanceof ZodError) {
    statusCode = 400;
    message = "Validation failed";
    errors = Object.fromEntries(
      err.issues.map((issue) => [issue.path.join(".") || "_", issue.message]),
    );
  } else if (err instanceof jwt.TokenExpiredError) {
    statusCode = 401;
    message = "Token expired";
  } else if (err instanceof jwt.JsonWebTokenError) {
    statusCode = 401;
    message = "Invalid token";
  } else if (err instanceof SyntaxError && "body" in err) {
    statusCode = 400;
    message = "Malformed JSON body";
  } else {
    const pg = findPgError(err);
    switch (pg?.code) {
      case "23505":
        statusCode = 409;
        message = "A record with this value already exists";
        errors = pg.detail;
        break;
      case "23001": // ON DELETE RESTRICT
      case "23503": // foreign key violation
        statusCode = 409;
        message = "This record is linked to another record that is missing or still in use";
        errors = pg.detail;
        break;
      case "23502":
      case "23514":
      case "22P02":
        statusCode = 400;
        message = "Invalid data";
        errors = pg.detail;
        break;
    }
  }

  if (statusCode === 500) console.error(err);

  res.status(statusCode).json({
    success: false,
    message,
    ...(errors !== undefined && { errors }),
    ...(!config.isProduction && statusCode === 500 && { stack: (err as Error)?.stack }),
  });
};
