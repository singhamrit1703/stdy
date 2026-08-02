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
    const { title } = req.body;

    const result = await createTodayDay(userId, title);

    return successResponse(
      res,
      201,
      result.created
        ? "Day created successfully"
        : "Today's day already exists",
      result
    );
  } catch (error) {
    console.error("Create day error:", error); // ✅ Shows full error
    return errorResponse(
      res,
      500,
      error instanceof Error ? error.message : "Failed to create day"
    );
  }
}

export async function getDays(
  req: Request,
  res: Response
) {
  try {
    const userId = req.user!.userId;

    console.log("Getting days for user:", userId); // ✅ Log the user ID

    const days = await getAllDays(userId);

    console.log("Days found:", days.length); // ✅ Log the result

    return successResponse(
      res,
      200,
      "Days fetched successfully",
      days
    );
  } catch (error) {
    console.error("Get days error - Full stack:", error); // ✅ Shows full error stack
    return errorResponse(
      res,
      500,
      error instanceof Error ? error.message : "Failed to fetch days"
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


import { getDayActivity } from "../services/day.service.js";

export async function getDayActivityController(
  req: Request,
  res: Response
) {
  try {
    const userId = req.user!.userId;
    const date = req.params.date as string;

    const activity = await getDayActivity(userId, date);

    return successResponse(
      res,
      200,
      "Day activity fetched successfully",
      activity
    );
  } catch (error) {
    if (error instanceof Error) {
      return errorResponse(res, 400, error.message);
    }
    return errorResponse(res, 500, "Failed to fetch day activity");
  }
}


import { getDayDetail, updateDayDetails } from "../services/day.service.js";

export async function getDayDetailController(req: Request, res: Response) {
  try {
    const userId = req.user!.userId;
    const dayId = req.params.id as string;
    const detail = await getDayDetail(userId, dayId);
    return successResponse(res, 200, "Day detail fetched successfully", detail);
  } catch (error) {
    if (error instanceof Error) return errorResponse(res, 404, error.message);
    return errorResponse(res, 500, "Failed to fetch day detail");
  }
}

export async function updateDayDetailsController(req: Request, res: Response) {
  try {
    const userId = req.user!.userId;
    const dayId = req.params.id as string;
    const day = await updateDayDetails(userId, dayId, req.body);
    return successResponse(res, 200, "Day updated successfully", day);
  } catch (error) {
    if (error instanceof Error) return errorResponse(res, 400, error.message);
    return errorResponse(res, 500, "Failed to update day");
  }
}