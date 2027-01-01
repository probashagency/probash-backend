import type { Request, Response } from "express";
import { sendResponse } from "../../../shared/utils/sendResponse";
import { intIdParam } from "../../../shared/utils/validation";
import { createDepartmentSchema, listDepartmentQuerySchema, updateDepartmentSchema } from "./department.validation";
import { departmentService } from "./department.service";

export const departmentController = {
  async list(req: Request, res: Response) {
    const query = listDepartmentQuerySchema.parse(req.query);
    const { data, meta } = await departmentService.list(query);
    sendResponse(res, { message: "Department list", data, meta });
  },

  async getById(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    sendResponse(res, { message: "Department", data: await departmentService.getById(id) });
  },

  async create(req: Request, res: Response) {
    const input = createDepartmentSchema.parse(req.body);
    sendResponse(res, { statusCode: 201, message: "Department created", data: await departmentService.create(input) });
  },

  async update(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    const input = updateDepartmentSchema.parse(req.body);
    sendResponse(res, { message: "Department updated", data: await departmentService.update(id, input) });
  },

  async remove(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    sendResponse(res, { message: "Department deleted", data: await departmentService.remove(id) });
  },
};
