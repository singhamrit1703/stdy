import { Request, Response } from "express";

import {
  createTodayDay,
  getAllDays,
  getTodayDay,
  updateDay,
} from "../services/day.service.js";

import {
  successResponse,
  errorResponse,
} from "../utils/response.js";

export async function createDay(
  req: Request,
  res: Response
) {
  try {
    const userId = req.user!.userId;

    const result = await createTodayDay(userId);

    return successResponse(
      res,
      201,
      result.created
        ? "Day created successfully"
        : "Today's day already exists",
      result
    );
  } catch {
    return errorResponse(
      res,
      500,
      "Failed to create day"
    );
  }
}

export async function getDays(
  req: Request,
  res: Response
) {
  try {
    const userId = req.user!.userId;

    const days = await getAllDays(userId);

    return successResponse(
      res,
      200,
      "Days fetched successfully",
      days
    );
  } catch {
    return errorResponse(
      res,
      500,
      "Failed to fetch days"
    );
  }
}

export async function getToday(
  req: Request,
  res: Response
) {
  try {
    const userId = req.user!.userId;

    const day = await getTodayDay(userId);

    return successResponse(
      res,
      200,
      "Today's day fetched successfully",
      day
    );
  } catch (error) {
    if (error instanceof Error) {
      return errorResponse(
        res,
        404,
        error.message
      );
    }

    return errorResponse(
      res,
      500,
      "Failed to fetch today's day"
    );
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

    const day = await updateDay(
      userId,
      id,
      req.body
    );

    return successResponse(
      res,
      200,
      "Day updated successfully",
      day
    );
  } catch (error) {
    if (error instanceof Error) {
      return errorResponse(
        res,
        404,
        error.message
      );
    }

    return errorResponse(
      res,
      500,
      "Failed to update day"
    );
  }
}