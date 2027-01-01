import type { Request, Response } from "express";
import { sendResponse } from "../../../shared/utils/sendResponse";
import { uuidParam } from "../../../shared/utils/validation";
import {
  createEmployeeSchema,
  listEmployeeQuerySchema,
  updateEmployeeSchema,
} from "./employee.validation";
import { employeeService } from "./employee.service";

export const employeeController = {
  async list(req: Request, res: Response) {
    const query = listEmployeeQuerySchema.parse(req.query);
    const { data, meta } = await employeeService.list(query);
    sendResponse(res, { message: "Employees", data, meta });
  },

  async getMine(req: Request, res: Response) {
    sendResponse(res, { message: "My employee profile", data: await employeeService.getMine(req.user!.sub) });
  },

  async getById(req: Request, res: Response) {
    const { id } = uuidParam.parse(req.params);
    sendResponse(res, { message: "Employee", data: await employeeService.getById(id) });
  },

  async create(req: Request, res: Response) {
    const input = createEmployeeSchema.parse(req.body);
    sendResponse(res, { statusCode: 201, message: "Employee created", data: await employeeService.create(input) });
  },

  async update(req: Request, res: Response) {
    const { id } = uuidParam.parse(req.params);
    const input = updateEmployeeSchema.parse(req.body);
    sendResponse(res, { message: "Employee updated", data: await employeeService.update(id, input) });
  },

  async remove(req: Request, res: Response) {
    const { id } = uuidParam.parse(req.params);
    sendResponse(res, { message: "Employee deleted", data: await employeeService.remove(id) });
  },
};
