import { Router } from "express";
import { STAFF } from "../../../shared/constants/roles";
import { authenticate, authorize } from "../../../shared/middlewares/auth";
import { productController } from "./product.controller";

const router = Router();

// Public reads
router.get("/", productController.list);
router.get("/:id", productController.getById);

// Staff writes
const canWrite = [authenticate, authorize(...STAFF)];
router.post("/", ...canWrite, productController.create);
router.patch("/:id", ...canWrite, productController.update);
router.delete("/:id", ...canWrite, productController.remove);

export default router;
