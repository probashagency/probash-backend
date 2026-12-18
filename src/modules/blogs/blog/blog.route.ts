import { Router } from "express";
import { STAFF } from "../../../shared/constants/roles";
import { authenticate, authorize, optionalAuth } from "../../../shared/middlewares/auth";
import { blogController } from "./blog.controller";

const router = Router();

// Public reads (staff with a token also see unpublished blogs)
router.get("/", optionalAuth, blogController.list);
router.get("/slug/:slug", optionalAuth, blogController.getBySlug);
router.get("/:id", optionalAuth, blogController.getById);

// Staff writes
const canWrite = [authenticate, authorize(...STAFF)];
router.post("/", ...canWrite, blogController.create);
router.patch("/:id", ...canWrite, blogController.update);
router.delete("/:id", ...canWrite, blogController.remove);

export default router;
