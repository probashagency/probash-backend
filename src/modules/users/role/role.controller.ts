import type { Request, Response } from "express";
import { sendResponse } from "../../../shared/utils/sendResponse";
import { intIdParam } from "../../../shared/utils/validation";
import { createRoleSchema, listRolesQuerySchema, updateRoleSchema } from "./role.validation";
import { roleService } from "./role.service";

export const roleController = {
  async list(req: Request, res: Response) {
    const query = listRolesQuerySchema.parse(req.query);
    const { data, meta } = await roleService.list(query);
    sendResponse(res, { message: "Roles", data, meta });
  },

  async getById(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    sendResponse(res, { message: "Role", data: await roleService.getById(id) });
  },

  async create(req: Request, res: Response) {
    const input = createRoleSchema.parse(req.body);
    sendResponse(res, { statusCode: 201, message: "Role created", data: await roleService.create(input) });
  },

  async update(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    const input = updateRoleSchema.parse(req.body);
    sendResponse(res, { message: "Role updated", data: await roleService.update(id, input) });
  },

  async remove(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    sendResponse(res, { message: "Role deleted", data: await roleService.remove(id) });
  },
};
