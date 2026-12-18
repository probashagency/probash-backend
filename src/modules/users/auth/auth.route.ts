import { Router } from "express";
import { authenticate } from "../../../shared/middlewares/auth";
import { authController } from "./auth.controller";

const router = Router();

router.post("/login", authController.login);
router.post("/refresh", authController.refresh);
router.post("/logout", authController.logout);
router.get("/me", authenticate, authController.me);
router.patch("/change-password", authenticate, authController.changePassword);

export default router;
