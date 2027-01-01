import type { Request, Response } from "express";
import { sendResponse } from "../../../shared/utils/sendResponse";
import { intIdParam } from "../../../shared/utils/validation";
import { createFaqSchema, listFaqQuerySchema, updateFaqSchema } from "./faq.validation";
import { faqService } from "./faq.service";

export const faqController = {
  async list(req: Request, res: Response) {
    const query = listFaqQuerySchema.parse(req.query);
    const { data, meta } = await faqService.list(query);
    sendResponse(res, { message: "FAQ list", data, meta });
  },

  async getById(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    sendResponse(res, { message: "FAQ", data: await faqService.getById(id) });
  },

  async create(req: Request, res: Response) {
    const input = createFaqSchema.parse(req.body);
    sendResponse(res, { statusCode: 201, message: "FAQ created", data: await faqService.create(input) });
  },

  async update(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    const input = updateFaqSchema.parse(req.body);
    sendResponse(res, { message: "FAQ updated", data: await faqService.update(id, input) });
  },

  async remove(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    sendResponse(res, { message: "FAQ deleted", data: await faqService.remove(id) });
  },
};
