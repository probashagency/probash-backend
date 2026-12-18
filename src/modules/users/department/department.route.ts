import { Router } from "express";
import { ADMINS } from "../../../shared/constants/roles";
import { authenticate, authorize } from "../../../shared/middlewares/auth";
import { departmentController } from "./department.controller";

const router = Router();

router.use(authenticate, authorize(...ADMINS));

router.get("/", departmentController.list);
router.get("/:id", departmentController.getById);
router.post("/", departmentController.create);
router.patch("/:id", departmentController.update);
router.delete("/:id", departmentController.remove);

export default router;
