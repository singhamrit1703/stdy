import { Router } from "express";

import { authenticate } from "../middleware/auth.middleware.js";

import {
  createFolderController,
  getFoldersController,
  getFolderController,
  updateFolderController,
  deleteFolderController,
} from "../controllers/folder.controller.js";

const router = Router();

router.use(authenticate);

router.post(
  "/projects/:projectId/folders",
  createFolderController
);

router.get(
  "/projects/:projectId/folders",
  getFoldersController
);

router.get(
  "/folders/:id",
  getFolderController
);

router.patch(
  "/folders/:id",
  updateFolderController
);

router.delete(
  "/folders/:id",
  deleteFolderController
);

export default router;