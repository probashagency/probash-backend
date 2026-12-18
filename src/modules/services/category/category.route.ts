import { Router } from "express";
import { STAFF } from "../../../shared/constants/roles";
import { authenticate, authorize, optionalAuth } from "../../../shared/middlewares/auth";
import { categoryController } from "./category.controller";

const router = Router();

// Public reads (staff with a token also see unpublished records)
router.get("/", optionalAuth, categoryController.list);
router.get("/:id", optionalAuth, categoryController.getById);

// Staff writes
const canWrite = [authenticate, authorize(...STAFF)];
router.post("/", ...canWrite, categoryController.create);
router.patch("/:id", ...canWrite, categoryController.update);
router.delete("/:id", ...canWrite, categoryController.remove);

export default router;
