import { Router } from "express";
import { ADMINS } from "../../../shared/constants/roles";
import { authenticate, authorize } from "../../../shared/middlewares/auth";
import { countryController } from "./country.controller";

const router = Router();

// Public reads
router.get("/", countryController.list);
router.get("/:id", countryController.getById);

// Staff writes
const canWrite = [authenticate, authorize(...ADMINS)];
router.post("/", ...canWrite, countryController.create);
router.patch("/:id", ...canWrite, countryController.update);
router.delete("/:id", ...canWrite, countryController.remove);

export default router;
