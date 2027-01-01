import type { Request, Response } from "express";
import { sendResponse } from "../../../shared/utils/sendResponse";
import { uuidParam } from "../../../shared/utils/validation";
import {
  createUserSchema,
  listUserQuerySchema,
  resetUserPasswordSchema,
  updateUserSchema,
} from "./user.validation";
import { userService } from "./user.service";

export const userController = {
  async list(req: Request, res: Response) {
    const query = listUserQuerySchema.parse(req.query);
    const { data, meta } = await userService.list(query);
    sendResponse(res, { message: "Users", data, meta });
  },

  async getById(req: Request, res: Response) {
    const { id } = uuidParam.parse(req.params);
    sendResponse(res, { message: "User", data: await userService.getById(id) });
  },

  async create(req: Request, res: Response) {
    const input = createUserSchema.parse(req.body);
    sendResponse(res, { statusCode: 201, message: "User created", data: await userService.create(input, req.user!) });
  },

  async update(req: Request, res: Response) {
    const { id } = uuidParam.parse(req.params);
    const input = updateUserSchema.parse(req.body);
    sendResponse(res, { message: "User updated", data: await userService.update(id, input, req.user!) });
  },

  async resetPassword(req: Request, res: Response) {
    const { id } = uuidParam.parse(req.params);
    const { password } = resetUserPasswordSchema.parse(req.body);
    await userService.resetPassword(id, password, req.user!);
    sendResponse(res, { message: "Password reset", data: null });
  },

  async remove(req: Request, res: Response) {
    const { id } = uuidParam.parse(req.params);
    sendResponse(res, { message: "User deleted", data: await userService.remove(id, req.user!) });
  },
};
