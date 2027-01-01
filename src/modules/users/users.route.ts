import { Router } from "express";
import authRouter from "./auth/auth.route";
import departmentRouter from "./department/department.route";
import designationRouter from "./designation/designation.route";
import employeeRouter from "./employee/employee.route";
import roleRouter from "./role/role.route";
import userRouter from "./user/user.route";

const router = Router();

router.use("/auth", authRouter);
router.use("/users", userRouter);
router.use("/roles", roleRouter);
router.use("/employees", employeeRouter);
router.use("/designations", designationRouter);
router.use("/departments", departmentRouter);

export default router;
