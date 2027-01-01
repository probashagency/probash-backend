import type { Request, Response } from "express";
import { sendResponse } from "../../../shared/utils/sendResponse";
import { uuidParam } from "../../../shared/utils/validation";
import { createClientSchema, listClientQuerySchema, updateClientSchema } from "./client.validation";
import { clientService } from "./client.service";

export const clientController = {
  async list(req: Request, res: Response) {
    const query = listClientQuerySchema.parse(req.query);
    const { data, meta } = await clientService.list(query);
    sendResponse(res, { message: "Client list", data, meta });
  },

  async getById(req: Request, res: Response) {
    const { id } = uuidParam.parse(req.params);
    sendResponse(res, { message: "Client", data: await clientService.getById(id) });
  },

  async create(req: Request, res: Response) {
    const input = createClientSchema.parse(req.body);
    sendResponse(res, { statusCode: 201, message: "Client created", data: await clientService.create(input) });
  },

  async update(req: Request, res: Response) {
    const { id } = uuidParam.parse(req.params);
    const input = updateClientSchema.parse(req.body);
    sendResponse(res, { message: "Client updated", data: await clientService.update(id, input) });
  },

  async remove(req: Request, res: Response) {
    const { id } = uuidParam.parse(req.params);
    sendResponse(res, { message: "Client deleted", data: await clientService.remove(id) });
  },
};
