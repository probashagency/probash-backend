import type { Request, Response } from "express";
import { sendResponse } from "../../../shared/utils/sendResponse";
import { intIdParam } from "../../../shared/utils/validation";
import { createDesignationSchema, listDesignationQuerySchema, updateDesignationSchema } from "./designation.validation";
import { designationService } from "./designation.service";

export const designationController = {
  async list(req: Request, res: Response) {
    const query = listDesignationQuerySchema.parse(req.query);
    const { data, meta } = await designationService.list(query);
    sendResponse(res, { message: "Designation list", data, meta });
  },

  async getById(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    sendResponse(res, { message: "Designation", data: await designationService.getById(id) });
  },

  async create(req: Request, res: Response) {
    const input = createDesignationSchema.parse(req.body);
    sendResponse(res, { statusCode: 201, message: "Designation created", data: await designationService.create(input) });
  },

  async update(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    const input = updateDesignationSchema.parse(req.body);
    sendResponse(res, { message: "Designation updated", data: await designationService.update(id, input) });
  },

  async remove(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    sendResponse(res, { message: "Designation deleted", data: await designationService.remove(id) });
  },
};
