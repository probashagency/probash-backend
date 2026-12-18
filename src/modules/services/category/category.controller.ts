import type { Request, Response } from "express";
import { isStaff } from "../../../shared/middlewares/auth";
import { sendResponse } from "../../../shared/utils/sendResponse";
import { intIdParam } from "../../../shared/utils/validation";
import { createCategorySchema, listCategoryQuerySchema, updateCategorySchema } from "./category.schema";
import { categoryService } from "./category.service";

export const categoryController = {
  async list(req: Request, res: Response) {
    const query = listCategoryQuerySchema.parse(req.query);
    const { data, meta } = await categoryService.list(query, isStaff(req));
    sendResponse(res, { message: "Service category list", data, meta });
  },

  async getById(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    sendResponse(res, { message: "Service category", data: await categoryService.getById(id, isStaff(req)) });
  },

  async create(req: Request, res: Response) {
    const input = createCategorySchema.parse(req.body);
    sendResponse(res, { statusCode: 201, message: "Service category created", data: await categoryService.create(input) });
  },

  async update(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    const input = updateCategorySchema.parse(req.body);
    sendResponse(res, { message: "Service category updated", data: await categoryService.update(id, input) });
  },

  async remove(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    sendResponse(res, { message: "Service category deleted", data: await categoryService.remove(id) });
  },
};
