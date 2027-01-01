import type { Request, Response } from "express";
import { sendResponse } from "../../../shared/utils/sendResponse";
import { intIdParam } from "../../../shared/utils/validation";
import { createPortfolioSchema, listPortfolioQuerySchema, updatePortfolioSchema } from "./portfolio.validation";
import { portfolioService } from "./portfolio.service";

export const portfolioController = {
  async list(req: Request, res: Response) {
    const query = listPortfolioQuerySchema.parse(req.query);
    const { data, meta } = await portfolioService.list(query);
    sendResponse(res, { message: "Portfolios", data, meta });
  },

  async getById(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    sendResponse(res, { message: "Portfolio", data: await portfolioService.getById(id) });
  },

  async create(req: Request, res: Response) {
    const input = createPortfolioSchema.parse(req.body);
    sendResponse(res, { statusCode: 201, message: "Portfolio created", data: await portfolioService.create(input) });
  },

  async update(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    const input = updatePortfolioSchema.parse(req.body);
    sendResponse(res, { message: "Portfolio updated", data: await portfolioService.update(id, input) });
  },

  async remove(req: Request, res: Response) {
    const { id } = intIdParam.parse(req.params);
    sendResponse(res, { message: "Portfolio deleted", data: await portfolioService.remove(id) });
  },
};
