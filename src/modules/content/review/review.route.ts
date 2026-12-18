import { Router } from "express";
import { STAFF } from "../../../shared/constants/roles";
import { authenticate, authorize, optionalAuth } from "../../../shared/middlewares/auth";
import { reviewController } from "./review.controller";

const router = Router();

// Public reads (staff with a token also see unpublished records)
router.get("/", optionalAuth, reviewController.list);
router.get("/:id", optionalAuth, reviewController.getById);

// Staff writes
const canWrite = [authenticate, authorize(...STAFF)];
router.post("/", ...canWrite, reviewController.create);
router.patch("/:id", ...canWrite, reviewController.update);
router.delete("/:id", ...canWrite, reviewController.remove);

export default router;
