import { Request, Response } from "express";

import {
  getUsers,
  getCurrentUser,
  setDefaultProject,
} from "../services/user.service.js";

import {
  successResponse,
  errorResponse,
} from "../utils/response.js";

export async function getUsersController(
  req: Request,
  res: Response
) {
  try {
    const users = await getUsers();

    return successResponse(
      res,
      200,
      "Users fetched successfully",
      users
    );
  } catch {
    return errorResponse(
      res,
      500,
      "Unable to fetch users"
    );
  }
}

export async function getMeController(req: Request, res: Response) {
  try {
    const userId = req.user!.userId;
    const user = await getCurrentUser(userId);
    return successResponse(res, 200, "User fetched successfully", user);
  } catch (error) {
    if (error instanceof Error) return errorResponse(res, 404, error.message);
    return errorResponse(res, 500, "Failed to fetch user");
  }
}

export async function setDefaultProjectController(req: Request, res: Response) {
  try {
    const userId = req.user!.userId;
    const { projectId } = req.body;
    const user = await setDefaultProject(userId, projectId);
    return successResponse(res, 200, "Default project updated", user);
  } catch (error) {
    if (error instanceof Error) return errorResponse(res, 400, error.message);
    return errorResponse(res, 500, "Failed to set default project");
  }
}