import { Router } from "express";
import { STAFF } from "../../../shared/constants/roles";
import { authenticate, authorize } from "../../../shared/middlewares/auth";
import { industryController } from "./industry.controller";

const router = Router();

// Public reads
router.get("/", industryController.list);
router.get("/:id", industryController.getById);

// Staff writes
const canWrite = [authenticate, authorize(...STAFF)];
router.post("/", ...canWrite, industryController.create);
router.patch("/:id", ...canWrite, industryController.update);
router.delete("/:id", ...canWrite, industryController.remove);

export default router;
