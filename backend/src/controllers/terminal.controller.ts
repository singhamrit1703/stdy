import { Request, Response } from "express";

import { runCommand } from "../services/terminal.service.js";

import {
  successResponse,
  errorResponse,
} from "../utils/response.js";

export const runCommandController = async (
  req: Request,
  res: Response
) => {
  try {
    const { command, cwd } = req.body;

    const result = await runCommand(
      command,
      cwd
    );

    return successResponse(
      res,
      200,
      "Command executed successfully",
      result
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
      "Failed to execute command"
    );
  }
};