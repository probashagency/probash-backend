import { Router } from "express";
import authorRouter from "./author/author.route";
import blogRouter from "./blog/blog.route";

const router = Router();

router.use("/blogs", blogRouter);
router.use("/authors", authorRouter);

export default router;
