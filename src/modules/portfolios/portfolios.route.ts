import { Router } from "express";
import industryRouter from "./industry/industry.route";
import portfolioRouter from "./portfolio/portfolio.route";
import productRouter from "./product/product.route";

const router = Router();

router.use("/portfolios", portfolioRouter);
router.use("/products", productRouter);
router.use("/industries", industryRouter);

export default router;
