import { Router } from "express";
import { STAFF } from "../../../shared/constants/roles";
import { authenticate, authorize } from "../../../shared/middlewares/auth";
import { portfolioController } from "./portfolio.controller";

const router = Router();

// Public reads
router.get("/", portfolioController.list);
router.get("/:id", portfolioController.getById);

// Staff writes
const canWrite = [authenticate, authorize(...STAFF)];
router.post("/", ...canWrite, portfolioController.create);
router.patch("/:id", ...canWrite, portfolioController.update);
router.delete("/:id", ...canWrite, portfolioController.remove);

export default router;
