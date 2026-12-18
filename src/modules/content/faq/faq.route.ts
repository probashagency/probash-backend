import { Router } from "express";
import { STAFF } from "../../../shared/constants/roles";
import { authenticate, authorize } from "../../../shared/middlewares/auth";
import { faqController } from "./faq.controller";

const router = Router();

// Public reads
router.get("/", faqController.list);
router.get("/:id", faqController.getById);

// Staff writes
const canWrite = [authenticate, authorize(...STAFF)];
router.post("/", ...canWrite, faqController.create);
router.patch("/:id", ...canWrite, faqController.update);
router.delete("/:id", ...canWrite, faqController.remove);

export default router;
