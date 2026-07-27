import { Router } from "express";

import { authenticate } from "../middleware/auth.middleware.js";

import { runCommandController } from "../controllers/terminal.controller.js";

const router = Router();

router.use(authenticate);

router.post(
  "/terminal/run",
  runCommandController
);

export default router;