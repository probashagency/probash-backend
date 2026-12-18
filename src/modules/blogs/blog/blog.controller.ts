import type { Request, Response } from "express";
import { isStaff } from "../../../shared/middlewares/auth";
import { sendResponse } from "../../../shared/utils/sendResponse";
import { uuidParam } from "../../../shared/utils/validation";
import { createBlogSchema, listBlogQuerySchema, slugParam, updateBlogSchema } from "./blog.schema";
import { blogService } from "./blog.service";

export const blogController = {
  async list(req: Request, res: Response) {
    const query = listBlogQuerySchema.parse(req.query);
    const { data, meta } = await blogService.list(query, isStaff(req));
    sendResponse(res, { message: "Blogs", data, meta });
  },

  async getBySlug(req: Request, res: Response) {
    const { slug } = slugParam.parse(req.params);
    sendResponse(res, { message: "Blog", data: await blogService.getBySlug(slug, isStaff(req)) });
  },

  async getById(req: Request, res: Response) {
    const { id } = uuidParam.parse(req.params);
    sendResponse(res, { message: "Blog", data: await blogService.getById(id, isStaff(req)) });
  },

  async create(req: Request, res: Response) {
    const input = createBlogSchema.parse(req.body);
    sendResponse(res, { statusCode: 201, message: "Blog created", data: await blogService.create(input) });
  },

  async update(req: Request, res: Response) {
    const { id } = uuidParam.parse(req.params);
    const input = updateBlogSchema.parse(req.body);
    sendResponse(res, { message: "Blog updated", data: await blogService.update(id, input) });
  },

  async remove(req: Request, res: Response) {
    const { id } = uuidParam.parse(req.params);
    sendResponse(res, { message: "Blog deleted", data: await blogService.remove(id) });
  },
};
