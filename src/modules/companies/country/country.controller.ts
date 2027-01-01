import type { Request, Response } from "express";
import { sendResponse } from "../../../shared/utils/sendResponse";
import { intIdParam } from "../../../shared/utils/validation";
import { createCountrySchema, listCountryQuerySchema, updateCountrySchema } from "./country.validation";
import { countryService } from "./country.service";

export const countryController = {
  async list(req: Request, res: Response) {
    const query = listCountryQuerySchema.parse(req.query);
    const { data, meta } = await countryService.list(query);
    sendResponse(res, { message: "Country list", data, meta });
  },

  async getById(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    sendResponse(res, { message: "Country", data: await countryService.getById(id) });
  },

  async create(req: Request, res: Response) {
    const input = createCountrySchema.parse(req.body);
    sendResponse(res, { statusCode: 201, message: "Country created", data: await countryService.create(input) });
  },

  async update(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    const input = updateCountrySchema.parse(req.body);
    sendResponse(res, { message: "Country updated", data: await countryService.update(id, input) });
  },

  async remove(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    sendResponse(res, { message: "Country deleted", data: await countryService.remove(id) });
  },
};
