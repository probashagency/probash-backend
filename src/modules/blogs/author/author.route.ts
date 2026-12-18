import { Router } from "express";
import { STAFF } from "../../../shared/constants/roles";
import { authenticate, authorize } from "../../../shared/middlewares/auth";
import { authorController } from "./author.controller";

const router = Router();

// Public reads
router.get("/", authorController.list);
router.get("/:id", authorController.getById);

// Staff writes
const canWrite = [authenticate, authorize(...STAFF)];
router.post("/", ...canWrite, authorController.create);
router.patch("/:id", ...canWrite, authorController.update);
router.delete("/:id", ...canWrite, authorController.remove);

export default router;
