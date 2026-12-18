import { Router } from "express";
import { STAFF } from "../../../shared/constants/roles";
import { authenticate, authorize } from "../../../shared/middlewares/auth";
import { clientController } from "./client.controller";

const router = Router();

router.use(authenticate, authorize(...STAFF));

router.get("/", clientController.list);
router.get("/:id", clientController.getById);
router.post("/", clientController.create);
router.patch("/:id", clientController.update);
router.delete("/:id", clientController.remove);

export default router;
