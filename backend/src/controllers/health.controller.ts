import { Request, Response } from "express";

import {
  successResponse,
} from "../utils/response.js";

export const healthCheck = (
  req: Request,
  res: Response
) => {
  return successResponse(
    res,
    200,
    "StudyOS Backend Running"
  );
};