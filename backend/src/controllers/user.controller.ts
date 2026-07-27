import { Request, Response } from "express";

import { getUsers } from "../services/user.service.js";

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