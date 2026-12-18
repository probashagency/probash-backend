import type { Request, Response } from "express";
import { isStaff } from "../../../shared/middlewares/auth";
import { sendResponse } from "../../../shared/utils/sendResponse";
import { uuidParam } from "../../../shared/utils/validation";
import {
  createServiceSchema,
  listServiceQuerySchema,
  slugParam,
  updateServiceSchema,
  upsertServiceDetailsSchema,
} from "./service.schema";
import { serviceService } from "./service.service";

export const serviceController = {
  async list(req: Request, res: Response) {
    const query = listServiceQuerySchema.parse(req.query);
    const { data, meta } = await serviceService.list(query, isStaff(req));
    sendResponse(res, { message: "Services", data, meta });
  },

  async getBySlug(req: Request, res: Response) {
    const { slug } = slugParam.parse(req.params);
    sendResponse(res, { message: "Service", data: await serviceService.getBySlug(slug, isStaff(req)) });
  },

  async getById(req: Request, res: Response) {
    const { id } = uuidParam.parse(req.params);
    sendResponse(res, { message: "Service", data: await serviceService.getById(id, isStaff(req)) });
  },

  async create(req: Request, res: Response) {
    const input = createServiceSchema.parse(req.body);
    sendResponse(res, { statusCode: 201, message: "Service created", data: await serviceService.create(input) });
  },

  async update(req: Request, res: Response) {
    const { id } = uuidParam.parse(req.params);
    const input = updateServiceSchema.parse(req.body);
    sendResponse(res, { message: "Service updated", data: await serviceService.update(id, input) });
  },

  async upsertDetails(req: Request, res: Response) {
    const { id } = uuidParam.parse(req.params);
    const input = upsertServiceDetailsSchema.parse(req.body);
    sendResponse(res, { message: "Service details saved", data: await serviceService.upsertDetails(id, input) });
  },

  async remove(req: Request, res: Response) {
    const { id } = uuidParam.parse(req.params);
    sendResponse(res, { message: "Service deleted", data: await serviceService.remove(id) });
  },
};
