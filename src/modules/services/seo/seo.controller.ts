import type { Request, Response } from "express";
import { sendResponse } from "../../../shared/utils/sendResponse";
import { uuidParam } from "../../../shared/utils/validation";
import { createSeoSchema, listSeoQuerySchema, updateSeoSchema, seoLookupParam } from "./seo.validation";
import { seoService } from "./seo.service";

export const seoController = {
  async list(req: Request, res: Response) {
    const query = listSeoQuerySchema.parse(req.query);
    const { data, meta } = await seoService.list(query);
    sendResponse(res, { message: "SEO metadata list", data, meta });
  },

  async getById(req: Request, res: Response) {
    const { id } = uuidParam.parse(req.params);
    sendResponse(res, { message: "SEO metadata", data: await seoService.getById(id) });
  },

  async getByPageKey(req: Request, res: Response) {
    const { pageKey } = seoLookupParam.parse(req.params);
    sendResponse(res, { message: "SEO metadata", data: await seoService.getByPageKey(pageKey) });
  },

  async create(req: Request, res: Response) {
    const input = createSeoSchema.parse(req.body);
    sendResponse(res, { statusCode: 201, message: "SEO metadata created", data: await seoService.create(input) });
  },

  async update(req: Request, res: Response) {
    const { id } = uuidParam.parse(req.params);
    const input = updateSeoSchema.parse(req.body);
    sendResponse(res, { message: "SEO metadata updated", data: await seoService.update(id, input) });
  },

  async remove(req: Request, res: Response) {
    const { id } = uuidParam.parse(req.params);
    sendResponse(res, { message: "SEO metadata deleted", data: await seoService.remove(id) });
  },
};
