import { Router } from "express";
import { ADMINS } from "../../../shared/constants/roles";
import { authenticate, authorize } from "../../../shared/middlewares/auth";
import { employeeController } from "./employee.controller";

const router = Router();

router.use(authenticate);

// any signed-in user can read their own profile
router.get("/me", employeeController.getMine);

router.get("/", authorize(...ADMINS), employeeController.list);
router.post("/", authorize(...ADMINS), employeeController.create);
router.get("/:id", authorize(...ADMINS), employeeController.getById);
router.patch("/:id", authorize(...ADMINS), employeeController.update);
router.delete("/:id", authorize(...ADMINS), employeeController.remove);

export default router;
