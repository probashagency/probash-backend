import { Router } from "express";
import blogsRouter from "../modules/blogs/blogs.route";
import companiesRouter from "../modules/companies/companies.route";
import contentRouter from "../modules/content/content.route";
import portfoliosRouter from "../modules/portfolios/portfolios.route";
import servicesRouter from "../modules/services/services.route";
import usersRouter from "../modules/users/users.route";

/** Everything under /api/v1. Each module group mounts its own paths. */
const router = Router();

router.use(usersRouter);
router.use(companiesRouter);
router.use(servicesRouter);
router.use(portfoliosRouter);
router.use(blogsRouter);
router.use(contentRouter);

export default router;
