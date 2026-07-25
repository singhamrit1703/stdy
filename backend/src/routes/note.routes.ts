import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import {
    createNoteController,
    getNotesController,
    getNoteController,
    updateNoteController,
    deleteNoteController,
} from "../controllers/note.controller.js";

const router = Router();

router.use(authenticate);

router.post("/days/:dayId/notes", createNoteController);

router.get("/days/:dayId/notes", getNotesController);

router.get("/notes/:id", getNoteController);

router.patch("/notes/:id", updateNoteController);

router.delete("/notes/:id", deleteNoteController);

export default router;