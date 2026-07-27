import { Router } from "express";

import { authenticate } from "../middleware/auth.middleware.js";

import { getProjectTreeController } from "../controllers/tree.controller.js";

const router = Router();

router.use(authenticate);

router.get(
  "/projects/:projectId/tree",
  getProjectTreeController
);

export default router;