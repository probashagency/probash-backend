import type { Request, Response } from "express";
import { isStaff } from "../../../shared/middlewares/auth";
import { sendResponse } from "../../../shared/utils/sendResponse";
import { stringIdParam } from "../../../shared/utils/validation";
import { createReviewSchema, listReviewQuerySchema, updateReviewSchema } from "./review.schema";
import { reviewService } from "./review.service";

export const reviewController = {
  async list(req: Request, res: Response) {
    const query = listReviewQuerySchema.parse(req.query);
    const { data, meta } = await reviewService.list(query, isStaff(req));
    sendResponse(res, { message: "Review list", data, meta });
  },

  async getById(req: Request, res: Response) {
    const { id } = stringIdParam.parse(req.params);
    sendResponse(res, { message: "Review", data: await reviewService.getById(id, isStaff(req)) });
  },

  async create(req: Request, res: Response) {
    const input = createReviewSchema.parse(req.body);
    sendResponse(res, { statusCode: 201, message: "Review created", data: await reviewService.create(input) });
  },

  async update(req: Request, res: Response) {
    const { id } = stringIdParam.parse(req.params);
    const input = updateReviewSchema.parse(req.body);
    sendResponse(res, { message: "Review updated", data: await reviewService.update(id, input) });
  },

  async remove(req: Request, res: Response) {
    const { id } = stringIdParam.parse(req.params);
    sendResponse(res, { message: "Review deleted", data: await reviewService.remove(id) });
  },
};
