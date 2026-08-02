import { Router } from "express";
import {
    createDay,
    getDays,
    getToday,
    updateDayController,
} from "../controllers/day.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { getDayActivityController } from "../controllers/day.controller.js";


const router = Router();

router.use(authenticate);

router.post("/", createDay);

router.get("/", getDays);

router.get("/today", getToday);

router.get("/:date/activity", getDayActivityController);

router.patch("/:id", updateDayController);

export default router;