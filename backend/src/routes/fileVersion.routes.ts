import { Router } from "express";

import { authenticate } from "../middleware/auth.middleware.js";

import {
  createFileVersionController,
  getFileVersionsController,
  restoreFileVersionController,
} from "../controllers/fileVersion.controller.js";

const router = Router();

router.use(authenticate);

router.post(
  "/files/version",
  createFileVersionController
);

router.get(
  "/files/:fileId/versions",
  getFileVersionsController
);

router.post(
  "/files/:fileId/versions/:versionId/restore",
  restoreFileVersionController
);

export default router;