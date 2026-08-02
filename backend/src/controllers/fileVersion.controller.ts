import { Request, Response } from "express";
import prisma from "../database/prisma.js";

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
    const userId = req.user!.userId; // ✅ ADDED: Get user ID
    const { fileId, content } = req.body;

    // ✅ ADDED: Verify file ownership
    const file = await prisma.file.findFirst({
      where: {
        id: fileId,
        folder: {
          project: {
            ownerId: userId,
          },
        },
      },
    });

    if (!file) {
      throw new Error("File not found");
    }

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