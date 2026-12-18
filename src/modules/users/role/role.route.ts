import { Router } from "express";
import { ADMINS, ROLES } from "../../../shared/constants/roles";
import { authenticate, authorize } from "../../../shared/middlewares/auth";
import { roleController } from "./role.controller";

const router = Router();

router.use(authenticate);

// Admins can read roles (to fill a dropdown); only a super admin can change them.
router.get("/", authorize(...ADMINS), roleController.list);
router.get("/:id", authorize(...ADMINS), roleController.getById);
router.post("/", authorize(ROLES.SUPER_ADMIN), roleController.create);
router.patch("/:id", authorize(ROLES.SUPER_ADMIN), roleController.update);
router.delete("/:id", authorize(ROLES.SUPER_ADMIN), roleController.remove);

export default router;
