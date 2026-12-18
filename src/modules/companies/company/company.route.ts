import { Router } from "express";
import { STAFF } from "../../../shared/constants/roles";
import { authenticate, authorize, optionalAuth } from "../../../shared/middlewares/auth";
import { companyController } from "./company.controller";

const router = Router();

// Public reads (staff with a token also see inactive companies)
router.get("/", optionalAuth, companyController.list);
router.get("/:id", optionalAuth, companyController.getById);

// Staff writes
const canWrite = [authenticate, authorize(...STAFF)];
router.post("/", ...canWrite, companyController.create);
router.patch("/:id", ...canWrite, companyController.update);
router.delete("/:id", ...canWrite, companyController.remove);

export default router;
