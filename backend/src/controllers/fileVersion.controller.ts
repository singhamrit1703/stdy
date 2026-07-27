import { Request, Response } from "express";

import {
  createFileVersion,
  getFileVersions,
  restoreFileVersion,
} from "../services/fileVersion.service.js";

import {
  successResponse,
  errorResponse,
} from "../utils/response.js";

export const createFileVersionController = async (
  req: Request,
  res: Response
) => {
  try {
    const { fileId, content } = req.body;

    const version = await createFileVersion(
      fileId,
      content
    );

    return successResponse(
      res,
      201,
      "Version created successfully",
      version
    );
  } catch (error) {
    if (error instanceof Error) {
      return errorResponse(res, 400, error.message);
    }

    return errorResponse(
      res,
      500,
      "Failed to create version"
    );
  }
};

export const getFileVersionsController = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user!.userId;
    const fileId = req.params.fileId as string;

    const versions = await getFileVersions(
      userId,
      fileId
    );

    return successResponse(
      res,
      200,
      "Versions fetched successfully",
      versions
    );
  } catch (error) {
    if (error instanceof Error) {
      return errorResponse(res, 400, error.message);
    }

    return errorResponse(
      res,
      500,
      "Failed to fetch versions"
    );
  }
};

export const restoreFileVersionController = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user!.userId;
    const fileId = req.params.fileId as string;
    const versionId = req.params.versionId as string;

    const version = await restoreFileVersion(
      userId,
      fileId,
      versionId
    );

    return successResponse(
      res,
      200,
      "Version restored successfully",
      version
    );
  } catch (error) {
    if (error instanceof Error) {
      return errorResponse(res, 400, error.message);
    }

    return errorResponse(
      res,
      500,
      "Failed to restore version"
    );
  }
};