import { Request, Response } from "express";
import { FileType } from "@prisma/client";
import {
  createFile,
  getFiles,
  getFile,
  updateFile,
  deleteFile,
} from "../services/file.service.js";

export const createFileController = async (req: Request, res: Response) => {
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

    res.status(201).json(file);
  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
};

export const getFilesController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.userId;
    const dayId = req.params.dayId as string;
    const files = await getFiles(userId, dayId);

    res.json(files);
  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
};

export const getFileController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.userId;
    const id = req.params.id as string;

    const file = await getFile(userId, id);

    res.json(file);
  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
};

export const updateFileController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.userId;
    const id = req.params.id as string;

    const file = await updateFile(userId, id, req.body);

    res.json(file);
  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
};

export const deleteFileController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.userId;
    const id = req.params.id as string;

    await deleteFile(userId, id);

    res.json({
      message: "File deleted successfully",
    });
  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
};