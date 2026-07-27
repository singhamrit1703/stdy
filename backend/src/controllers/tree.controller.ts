import { Request, Response } from "express";

import { getProjectTree } from "../services/tree.service.js";

import {
  successResponse,
  errorResponse,
} from "../utils/response.js";

export const getProjectTreeController = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user!.userId;
    const projectId = req.params.projectId as string;

    const tree = await getProjectTree(
      userId,
      projectId
    );

    return successResponse(
      res,
      200,
      "Project tree fetched successfully",
      tree
    );
  } catch (error) {
    if (error instanceof Error) {
      return errorResponse(
        res,
        400,
        error.message
      );
    }

    return errorResponse(
      res,
      500,
      "Failed to fetch project tree"
    );
  }
};