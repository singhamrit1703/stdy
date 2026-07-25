import { Router } from "express";
import { getUsersController } from "../controllers/user.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/", authenticate, getUsersController);

export default router;