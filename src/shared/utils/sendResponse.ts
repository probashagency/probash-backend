import type { Response } from "express";
import type { PaginationMeta } from "./pagination";

/**
 * Every successful response has the same envelope, which keeps
 * RTK Query `transformResponse` on the frontend trivial:
 * { success: true, message, data, meta? }
 */
export type ApiResponse<T> = {
  success: true;
  message: string;
  data: T;
  meta?: PaginationMeta;
};

export const sendResponse = <T>(
  res: Response,
  { statusCode = 200, message = "Success", data, meta }: {
    statusCode?: number;
    message?: string;
    data: T;
    meta?: PaginationMeta;
  },
) => {
  const body: ApiResponse<T> = { success: true, message, data };
  if (meta) body.meta = meta;
  res.status(statusCode).json(body);
};
