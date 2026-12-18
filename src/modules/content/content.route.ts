import { Router } from "express";
import faqRouter from "./faq/faq.route";
import reviewRouter from "./review/review.route";

const router = Router();

router.use("/faqs", faqRouter);
router.use("/reviews", reviewRouter);

export default router;
