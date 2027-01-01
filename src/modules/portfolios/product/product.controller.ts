import type { Request, Response } from "express";
import { sendResponse } from "../../../shared/utils/sendResponse";
import { intIdParam } from "../../../shared/utils/validation";
import { createProductSchema, listProductQuerySchema, updateProductSchema } from "./product.validation";
import { productService } from "./product.service";

export const productController = {
  async list(req: Request, res: Response) {
    const query = listProductQuerySchema.parse(req.query);
    const { data, meta } = await productService.list(query);
    sendResponse(res, { message: "Products", data, meta });
  },

  async getById(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    sendResponse(res, { message: "Product", data: await productService.getById(id) });
  },

  async create(req: Request, res: Response) {
    const input = createProductSchema.parse(req.body);
    sendResponse(res, { statusCode: 201, message: "Product created", data: await productService.create(input) });
  },

  async update(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    const input = updateProductSchema.parse(req.body);
    sendResponse(res, { message: "Product updated", data: await productService.update(id, input) });
  },

  async remove(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    sendResponse(res, { message: "Product deleted", data: await productService.remove(id) });
  },
};
