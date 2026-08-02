import { Router } from "express";
import {
    createDay,
    getDays,
    getToday,
    updateDayController,
    getDayActivityController,
    getDayDetailController,
    updateDayDetailsController,
} from "../controllers/day.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";


const router = Router();

router.use(authenticate);

router.post("/", createDay);

router.get("/", getDays);

router.get("/today", getToday);

router.get("/:date/activity", getDayActivityController);

router.get("/:id/detail", getDayDetailController);
router.patch("/:id/details", updateDayDetailsController);

router.patch("/:id", updateDayController);

export default router;