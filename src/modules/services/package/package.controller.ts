import type { Request, Response } from "express";
import { sendResponse } from "../../../shared/utils/sendResponse";
import { intIdParam } from "../../../shared/utils/validation";
import { createPackageSchema, listPackageQuerySchema, updatePackageSchema } from "./package.validation";
import { packageService } from "./package.service";

export const packageController = {
  async list(req: Request, res: Response) {
    const query = listPackageQuerySchema.parse(req.query);
    const { data, meta } = await packageService.list(query);
    sendResponse(res, { message: "Package list", data, meta });
  },

  async getById(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    sendResponse(res, { message: "Package", data: await packageService.getById(id) });
  },

  async create(req: Request, res: Response) {
    const input = createPackageSchema.parse(req.body);
    sendResponse(res, { statusCode: 201, message: "Package created", data: await packageService.create(input) });
  },

  async update(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    const input = updatePackageSchema.parse(req.body);
    sendResponse(res, { message: "Package updated", data: await packageService.update(id, input) });
  },

  async remove(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    sendResponse(res, { message: "Package deleted", data: await packageService.remove(id) });
  },
};
