import { Request, Response } from "express";
import { FileType } from "@prisma/client";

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
    const dayId = req.params.dayId as string;
    const { name, type, content } = req.body;

    const file = await createFile(
      userId,
      dayId,
      name,
      type as FileType,
      content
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
    const dayId = req.params.dayId as string;

    const files = await getFiles(userId, dayId);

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
    const id = req.params.id as string;

    const file = await getFile(userId, id);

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
    const id = req.params.id as string;

    const file = await updateFile(
      userId,
      id,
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
    const id = req.params.id as string;

    await deleteFile(userId, id);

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