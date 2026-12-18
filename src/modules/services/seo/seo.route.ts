import { Router } from "express";
import { STAFF } from "../../../shared/constants/roles";
import { authenticate, authorize } from "../../../shared/middlewares/auth";
import { seoController } from "./seo.controller";

const router = Router();

// Public reads
router.get("/", seoController.list);
router.get("/page/:pageKey", seoController.getByPageKey);
router.get("/:id", seoController.getById);

// Staff writes
const canWrite = [authenticate, authorize(...STAFF)];
router.post("/", ...canWrite, seoController.create);
router.patch("/:id", ...canWrite, seoController.update);
router.delete("/:id", ...canWrite, seoController.remove);

export default router;
