import { Router } from "express";
import { STAFF } from "../../../shared/constants/roles";
import { authenticate, authorize, optionalAuth } from "../../../shared/middlewares/auth";
import { serviceController } from "./service.controller";

const router = Router();

// Public reads (staff with a token also see inactive services)
router.get("/", optionalAuth, serviceController.list);
router.get("/slug/:slug", optionalAuth, serviceController.getBySlug);
router.get("/:id", optionalAuth, serviceController.getById);

// Staff writes
const canWrite = [authenticate, authorize(...STAFF)];
router.post("/", ...canWrite, serviceController.create);
router.patch("/:id", ...canWrite, serviceController.update);
router.put("/:id/details", ...canWrite, serviceController.upsertDetails);
router.delete("/:id", ...canWrite, serviceController.remove);

export default router;
