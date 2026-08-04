import { Request, Response } from "express";
import { runCode } from "../services/runCode.service.js";
import { successResponse, errorResponse } from "../utils/response.js";

export const runCodeController = async (req: Request, res: Response) => {
  try {
    const { fileName, extension, content } = req.body;

    if (!fileName || !extension || content === undefined) {
      return errorResponse(res, 400, "fileName, extension, and content are required");
    }

    const result = await runCode(fileName, extension, content);
    return successResponse(res, 200, "Code executed", result);
  } catch (error) {
    if (error instanceof Error) return errorResponse(res, 500, error.message);
    return errorResponse(res, 500, "Failed to run code");
  }
};