import { Router } from "express";
import {
    createUserController,
    getUsersController,
} from "../controllers/user.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";

const router = Router();

router.post("/", createUserController);
router.get("/", authenticate, getUsersController);

export default router;
