import { Request, Response } from "express";
import {
    createNote,
    getNotes,
    getNote,
    updateNote,
    deleteNote,
} from "../services/note.service.js";

export async function createNoteController(req: Request, res: Response) {
    try {
        const userId = req.user!.userId;
        const { dayId } = req.params;
        const { title, content } = req.body;

        if (!title || !content) {
            res.status(400).json({
                success: false,
                message: "Title and content are required",
            });
            return;
        }

        const note = await createNote(userId, dayId, title, content);

        res.status(201).json({
            success: true,
            note,
        });
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({
                success: false,
                message: error.message,
            });
            return;
        }

        res.status(500).json({
            success: false,
            message: "Failed to create note",
        });
    }
}

export async function getNotesController(req: Request, res: Response) {
    try {
        const userId = req.user!.userId;
        const { dayId } = req.params;

        const notes = await getNotes(userId, dayId);

        res.status(200).json({
            success: true,
            notes,
        });
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({
                success: false,
                message: error.message,
            });
            return;
        }

        res.status(500).json({
            success: false,
            message: "Failed to fetch notes",
        });
    }
}

export async function getNoteController(req: Request, res: Response) {
    try {
        const userId = req.user!.userId;
        const { id } = req.params;

        const note = await getNote(userId, id);

        res.status(200).json({
            success: true,
            note,
        });
    } catch (error) {
        if (error instanceof Error) {
            res.status(404).json({
                success: false,
                message: error.message,
            });
            return;
        }

        res.status(500).json({
            success: false,
            message: "Failed to fetch note",
        });
    }
}

export async function updateNoteController(req: Request, res: Response) {
    try {
        const userId = req.user!.userId;
        const { id } = req.params;

        const note = await updateNote(userId, id, req.body);

        res.status(200).json({
            success: true,
            note,
        });
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({
                success: false,
                message: error.message,
            });
            return;
        }

        res.status(500).json({
            success: false,
            message: "Failed to update note",
        });
    }
}

export async function deleteNoteController(req: Request, res: Response) {
    try {
        const userId = req.user!.userId;
        const { id } = req.params;

        const result = await deleteNote(userId, id);

        res.status(200).json({
            success: true,
            ...result,
        });
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({
                success: false,
                message: error.message,
            });
            return;
        }

        res.status(500).json({
            success: false,
            message: "Failed to delete note",
        });
    }
}