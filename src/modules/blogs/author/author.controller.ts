import type { Request, Response } from "express";
import { sendResponse } from "../../../shared/utils/sendResponse";
import { intIdParam } from "../../../shared/utils/validation";
import { createAuthorSchema, listAuthorQuerySchema, updateAuthorSchema } from "./author.validation";
import { authorService } from "./author.service";

export const authorController = {
  async list(req: Request, res: Response) {
    const query = listAuthorQuerySchema.parse(req.query);
    const { data, meta } = await authorService.list(query);
    sendResponse(res, { message: "Author list", data, meta });
  },

  async getById(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    sendResponse(res, { message: "Author", data: await authorService.getById(id) });
  },

  async create(req: Request, res: Response) {
    const input = createAuthorSchema.parse(req.body);
    sendResponse(res, { statusCode: 201, message: "Author created", data: await authorService.create(input) });
  },

  async update(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    const input = updateAuthorSchema.parse(req.body);
    sendResponse(res, { message: "Author updated", data: await authorService.update(id, input) });
  },

  async remove(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    sendResponse(res, { message: "Author deleted", data: await authorService.remove(id) });
  },
};
