import { Router } from "express";
import { ADMINS } from "../../../shared/constants/roles";
import { authenticate, authorize } from "../../../shared/middlewares/auth";
import { userController } from "./user.controller";

const router = Router();

router.use(authenticate, authorize(...ADMINS));

router.get("/", userController.list);
router.post("/", userController.create);
router.get("/:id", userController.getById);
router.patch("/:id", userController.update);
router.patch("/:id/password", userController.resetPassword);
router.delete("/:id", userController.remove);

export default router;
