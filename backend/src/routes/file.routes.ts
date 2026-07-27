import { Router } from "express";

import { authenticate } from "../middleware/auth.middleware.js";

import {
  createFileController,
  getFilesController,
  getFileController,
  updateFileController,
  deleteFileController,
} from "../controllers/file.controller.js";

const router = Router();

router.use(authenticate);

// Files inside a folder
router.post(
  "/folders/:folderId/files",
  createFileController
);

router.get(
  "/folders/:folderId/files",
  getFilesController
);

// Single file
router.get(
  "/files/:id",
  getFileController
);

router.patch(
  "/files/:id",
  updateFileController
);

router.delete(
  "/files/:id",
  deleteFileController
);

export default router;