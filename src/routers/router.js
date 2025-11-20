import { Router } from "express";
import routerUsers from "./usersRouter.js";

const router = Router();

router.use("/users", routerUsers);

export default router