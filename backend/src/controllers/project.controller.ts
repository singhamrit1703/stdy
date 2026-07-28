import { Request, Response } from "express";

import {
  createProject,
  getProjects,
  getProject,
  updateProject,
  deleteProject,
} from "../services/project.service.js";

import {
  successResponse,
  errorResponse,
} from "../utils/response.js";

export const createProjectController = async (
  req: Request,
  res: Response
) => {
  try {
    console.log("BODY:", req.body);
console.log("USER:", req.user);

const userId = req.user!.userId;

    const project = await createProject(
      userId,
      req.body
    );

    return successResponse(
      res,
      201,
      "Project created successfully",
      project
    );
  } catch (error) {
  console.error(error);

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
      "Failed to create project"
    );
  }
};

export const getProjectsController = async (
  req: Request,
  res: Response
) => {
  try {
    console.log("BODY:", req.body);
console.log("USER:", req.user);

const userId = req.user!.userId;

    const projects = await getProjects(userId);

    return successResponse(
      res,
      200,
      "Projects fetched successfully",
      projects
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
      "Failed to fetch projects"
    );
  }
};

export const getProjectController = async (
  req: Request,
  res: Response
) => {
  try {
    console.log("BODY:", req.body);
console.log("USER:", req.user);

const userId = req.user!.userId;
    const projectId = req.params.id as string;

    const project = await getProject(
      userId,
      projectId
    );

    return successResponse(
      res,
      200,
      "Project fetched successfully",
      project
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
      "Failed to fetch project"
    );
  }
};

export const updateProjectController = async (
  req: Request,
  res: Response
) => {
  try {
    console.log("BODY:", req.body);
console.log("USER:", req.user);

const userId = req.user!.userId;
    const projectId = req.params.id as string;

    const project = await updateProject(
      userId,
      projectId,
      req.body
    );

    return successResponse(
      res,
      200,
      "Project updated successfully",
      project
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
      "Failed to update project"
    );
  }
};

export const deleteProjectController = async (
  req: Request,
  res: Response
) => {
  try {
    console.log("BODY:", req.body);
console.log("USER:", req.user);

const userId = req.user!.userId;
    const projectId = req.params.id as string;

    await deleteProject(
      userId,
      projectId
    );

    return successResponse(
      res,
      200,
      "Project deleted successfully"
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
      "Failed to delete project"
    );
  }
};