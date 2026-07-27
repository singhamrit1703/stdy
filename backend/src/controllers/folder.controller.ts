import { Request, Response } from "express";

import {
  createFolder,
  getFolders,
  getFolder,
  updateFolder,
  deleteFolder,
} from "../services/folder.service.js";

import {
  successResponse,
  errorResponse,
} from "../utils/response.js";

export const createFolderController = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user!.userId;
    const projectId = req.params.projectId as string;

    const folder = await createFolder(
      userId,
      projectId,
      req.body
    );

    return successResponse(
      res,
      201,
      "Folder created successfully",
      folder
    );
  } catch (error) {
    if (error instanceof Error) {
      return errorResponse(res, 400, error.message);
    }

    return errorResponse(
      res,
      500,
      "Failed to create folder"
    );
  }
};

export const getFoldersController = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user!.userId;
    const projectId = req.params.projectId as string;

    const folders = await getFolders(
      userId,
      projectId
    );

    return successResponse(
      res,
      200,
      "Folders fetched successfully",
      folders
    );
  } catch (error) {
    if (error instanceof Error) {
      return errorResponse(res, 400, error.message);
    }

    return errorResponse(
      res,
      500,
      "Failed to fetch folders"
    );
  }
};

export const getFolderController = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user!.userId;
    const folderId = req.params.id as string;

    const folder = await getFolder(
      userId,
      folderId
    );

    return successResponse(
      res,
      200,
      "Folder fetched successfully",
      folder
    );
  } catch (error) {
    if (error instanceof Error) {
      return errorResponse(res, 404, error.message);
    }

    return errorResponse(
      res,
      500,
      "Failed to fetch folder"
    );
  }
};

export const updateFolderController = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user!.userId;
    const folderId = req.params.id as string;

    const folder = await updateFolder(
      userId,
      folderId,
      req.body
    );

    return successResponse(
      res,
      200,
      "Folder updated successfully",
      folder
    );
  } catch (error) {
    if (error instanceof Error) {
      return errorResponse(res, 400, error.message);
    }

    return errorResponse(
      res,
     500,
      "Failed to update folder"
    );
  }
};

export const deleteFolderController = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user!.userId;
    const folderId = req.params.id as string;

    await deleteFolder(
      userId,
      folderId
    );

    return successResponse(
      res,
      200,
      "Folder deleted successfully"
    );
  } catch (error) {
    if (error instanceof Error) {
      return errorResponse(res, 400, error.message);
    }

    return errorResponse(
      res,
      500,
      "Failed to delete folder"
    );
  }
};