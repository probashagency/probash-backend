import { Router } from "express";
import { ADMINS } from "../../../shared/constants/roles";
import { authenticate, authorize } from "../../../shared/middlewares/auth";
import { designationController } from "./designation.controller";

const router = Router();

router.use(authenticate, authorize(...ADMINS));

router.get("/", designationController.list);
router.get("/:id", designationController.getById);
router.post("/", designationController.create);
router.patch("/:id", designationController.update);
router.delete("/:id", designationController.remove);

export default router;
