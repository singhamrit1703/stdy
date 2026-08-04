import { Router } from "express";

import { authenticate } from "../middleware/auth.middleware.js";

import { runCommandController } from "../controllers/terminal.controller.js";
import { runCodeController } from "../controllers/runCode.controller.js";

const router = Router();

router.use(authenticate);

router.post("/terminal/run", runCommandController);
router.post("/run-code", runCodeController);

export default router;