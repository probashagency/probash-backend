import { Router } from "express";
import clientRouter from "./client/client.route";
import companyRouter from "./company/company.route";
import countryRouter from "./country/country.route";

const router = Router();

router.use("/companies", companyRouter);
router.use("/clients", clientRouter);
router.use("/countries", countryRouter);

export default router;
