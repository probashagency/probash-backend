import type { Request, Response } from "express";
import { isStaff } from "../../../shared/middlewares/auth";
import { sendResponse } from "../../../shared/utils/sendResponse";
import { uuidParam } from "../../../shared/utils/validation";
import { createCompanySchema, listCompanyQuerySchema, updateCompanySchema } from "./company.schema";
import { companyService } from "./company.service";

export const companyController = {
  async list(req: Request, res: Response) {
    const query = listCompanyQuerySchema.parse(req.query);
    const { data, meta } = await companyService.list(query, isStaff(req));
    sendResponse(res, { message: "Companies", data, meta });
  },

  async getById(req: Request, res: Response) {
    const { id } = uuidParam.parse(req.params);
    sendResponse(res, { message: "Company", data: await companyService.getById(id, isStaff(req)) });
  },

  async create(req: Request, res: Response) {
    const input = createCompanySchema.parse(req.body);
    sendResponse(res, { statusCode: 201, message: "Company created", data: await companyService.create(input) });
  },

  async update(req: Request, res: Response) {
    const { id } = uuidParam.parse(req.params);
    const input = updateCompanySchema.parse(req.body);
    sendResponse(res, { message: "Company updated", data: await companyService.update(id, input) });
  },

  async remove(req: Request, res: Response) {
    const { id } = uuidParam.parse(req.params);
    sendResponse(res, { message: "Company deleted", data: await companyService.remove(id) });
  },
};
