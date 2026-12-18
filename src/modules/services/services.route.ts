import { Router } from "express";
import categoryRouter from "./category/category.route";
import packageRouter from "./package/package.route";
import seoRouter from "./seo/seo.route";
import serviceRouter from "./service/service.route";

const router = Router();

router.use("/services", serviceRouter);
router.use("/service-categories", categoryRouter);
router.use("/packages", packageRouter);
router.use("/seo", seoRouter);

export default router;
