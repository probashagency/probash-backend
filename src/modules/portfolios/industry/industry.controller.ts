import type { Request, Response } from "express";
import { sendResponse } from "../../../shared/utils/sendResponse";
import { intIdParam } from "../../../shared/utils/validation";
import { createIndustrySchema, listIndustryQuerySchema, updateIndustrySchema } from "./industry.validation";
import { industryService } from "./industry.service";

export const industryController = {
  async list(req: Request, res: Response) {
    const query = listIndustryQuerySchema.parse(req.query);
    const { data, meta } = await industryService.list(query);
    sendResponse(res, { message: "Industry list", data, meta });
  },

  async getById(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    sendResponse(res, { message: "Industry", data: await industryService.getById(id) });
  },

  async create(req: Request, res: Response) {
    const input = createIndustrySchema.parse(req.body);
    sendResponse(res, { statusCode: 201, message: "Industry created", data: await industryService.create(input) });
  },

  async update(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    const input = updateIndustrySchema.parse(req.body);
    sendResponse(res, { message: "Industry updated", data: await industryService.update(id, input) });
  },

  async remove(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    sendResponse(res, { message: "Industry deleted", data: await industryService.remove(id) });
  },
};
