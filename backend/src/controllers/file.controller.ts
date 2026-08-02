import { Request, Response } from "express";
// ✅ REMOVED: import { FileType } from "@prisma/client"; - not an enum

import {
  createFile,
  getFiles,
  getFile,
  updateFile,
  deleteFile,
} from "../services/file.service.js";

import {
  successResponse,
  errorResponse,
} from "../utils/response.js";

export const createFileController = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user!.userId;
    const folderId = req.params.folderId as string;

    const { name, extension, content } = req.body;

    const file = await createFile(
      userId,
      folderId,
      {
        name,
        extension: extension as string, // ✅ Changed from FileType to string
        content,
      }
    );

    return successResponse(
      res,
      201,
      "File created successfully",
      file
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
      "Failed to create file"
    );
  }
};

export const getFilesController = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user!.userId;
    const folderId = req.params.folderId as string;

    const files = await getFiles(
      userId,
      folderId
    );

    return successResponse(
      res,
      200,
      "Files fetched successfully",
      files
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
      "Failed to fetch files"
    );
  }
};

export const getFileController = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user!.userId;
    const fileId = req.params.id as string;

    const file = await getFile(
      userId,
      fileId
    );

    return successResponse(
      res,
      200,
      "File fetched successfully",
      file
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
      "Failed to fetch file"
    );
  }
};

export const updateFileController = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user!.userId;
    const fileId = req.params.id as string;

    const file = await updateFile(
      userId,
      fileId,
      req.body
    );

    return successResponse(
      res,
      200,
      "File updated successfully",
      file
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
      "Failed to update file"
    );
  }
};

export const deleteFileController = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user!.userId;
    const fileId = req.params.id as string;

    await deleteFile(
      userId,
      fileId
    );

    return successResponse(
      res,
      200,
      "File deleted successfully"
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
      "Failed to delete file"
    );
  }
};