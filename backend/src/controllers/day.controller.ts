import { Request, Response } from "express";
import {
    createTodayDay,
    getAllDays,
    getTodayDay,
    updateDay,
} from "../services/day.service.js";

export async function createDay(req: Request, res: Response) {
    try {
        const userId = req.user!.userId;

        const result = await createTodayDay(userId);

        res.status(201).json({
            success: true,
            created: result.created,
            day: result.day,
        });
    } catch {
        res.status(500).json({
            success: false,
            message: "Failed to create day",
        });
    }
}

export async function getDays(req: Request, res: Response) {
    try {
        const userId = req.user!.userId;

        const days = await getAllDays(userId);

        res.json({
            success: true,
            days,
        });
    } catch {
        res.status(500).json({
            success: false,
            message: "Failed to fetch days",
        });
    }
}

export async function getToday(req: Request, res: Response) {
    try {
        const userId = req.user!.userId;

        const day = await getTodayDay(userId);

        res.json({
            success: true,
            day,
        });
    } catch {
        res.status(500).json({
            success: false,
            message: "Failed to fetch today",
        });
    }
}

export async function updateDayController(
    req: Request,
    res: Response
) {
    try {
        const userId = req.user!.userId;
        const id = Array.isArray(req.params.id)
    ? req.params.id[0]
    : req.params.id;

        const day = await updateDay(userId, id, req.body);

        res.json({
            success: true,
            day,
        });
    } catch (error) {
        res.status(404).json({
            success: false,
            message: error instanceof Error ? error.message : "Error",
        });
    }
}