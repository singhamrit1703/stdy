import { Router } from "express";
import { getUsersController } from "../controllers/user.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { getMeController, setDefaultProjectController } from "../controllers/user.controller.js";


const router = Router();

router.get("/", authenticate, getUsersController);


router.get("/me", authenticate, getMeController);
router.patch("/me/default-project", authenticate, setDefaultProjectController);


export default router;

