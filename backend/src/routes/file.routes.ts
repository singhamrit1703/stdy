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

// Create a file for a day
router.post("/days/:dayId/files", createFileController);

// Get all files of a day
router.get("/days/:dayId/files", getFilesController);

// Get a single file
router.get("/files/:id", getFileController);

// Update a file
router.patch("/files/:id", updateFileController);

// Delete a file
router.delete("/files/:id", deleteFileController);

export default router;