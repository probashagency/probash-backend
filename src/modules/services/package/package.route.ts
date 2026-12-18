import { Router } from "express";
import { STAFF } from "../../../shared/constants/roles";
import { authenticate, authorize } from "../../../shared/middlewares/auth";
import { packageController } from "./package.controller";

const router = Router();

// Public reads
router.get("/", packageController.list);
router.get("/:id", packageController.getById);

// Staff writes
const canWrite = [authenticate, authorize(...STAFF)];
router.post("/", ...canWrite, packageController.create);
router.patch("/:id", ...canWrite, packageController.update);
router.delete("/:id", ...canWrite, packageController.remove);

export default router;
