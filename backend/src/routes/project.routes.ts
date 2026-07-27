import { Router } from "express";

import { authenticate } from "../middleware/auth.middleware.js";

import {
  createProjectController,
  getProjectsController,
  getProjectController,
  updateProjectController,
  deleteProjectController,
} from "../controllers/project.controller.js";

const router = Router();

router.use(authenticate);

router.post("/", createProjectController);

router.get("/", getProjectsController);

router.get("/:id", getProjectController);

router.patch("/:id", updateProjectController);

router.delete("/:id", deleteProjectController);

export default router;