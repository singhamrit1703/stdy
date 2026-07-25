import { FileType } from "@prisma/client";
import prisma from "../database/prisma.js";

export const createFile = async (
  userId: string,
  dayId: string,
  name: string,
  type: FileType,
  content: string
) => {
  const day = await prisma.day.findFirst({
    where: {
      id: dayId,
      userId,
    },
  });

  if (!day) {
    throw new Error("Day not found");
  }

  const existingFile = await prisma.file.findFirst({
    where: {
      dayId,
      name,
    },
  });

  if (existingFile) {
    throw new Error("A file with this name already exists in this day.");
  }

  return prisma.file.create({
    data: {
      name,
      type,
      content,
      dayId,
    },
  });
};

export const getFiles = async (userId: string, dayId: string) => {
  const day = await prisma.day.findFirst({
    where: {
      id: dayId,
      userId,
    },
  });

  if (!day) {
    throw new Error("Day not found");
  }

  return prisma.file.findMany({
    where: {
      dayId,
    },
    orderBy: {
      createdAt: "asc",
    },
  });
};

export const getFile = async (userId: string, fileId: string) => {
  const file = await prisma.file.findFirst({
    where: {
      id: fileId,
      day: {
        userId,
      },
    },
  });

  if (!file) {
    throw new Error("File not found");
  }

  return file;
};

export const updateFile = async (
  userId: string,
  fileId: string,
  data: {
    name?: string;
    type?: FileType;
    content?: string;
    isPinned?: boolean;
    isFavorite?: boolean;
  }
) => {
  const file = await prisma.file.findFirst({
    where: {
      id: fileId,
      day: {
        userId,
      },
    },
  });

  if (!file) {
    throw new Error("File not found");
  }

  if (data.name) {
    const existingFile = await prisma.file.findFirst({
      where: {
        dayId: file.dayId,
        name: data.name,
        NOT: {
          id: fileId,
        },
      },
    });

    if (existingFile) {
      throw new Error("A file with this name already exists in this day.");
    }
  }

  return prisma.file.update({
    where: {
      id: fileId,
    },
    data,
  });
};

export const deleteFile = async (userId: string, fileId: string) => {
  const file = await prisma.file.findFirst({
    where: {
      id: fileId,
      day: {
        userId,
      },
    },
  });

  if (!file) {
    throw new Error("File not found");
  }

  return prisma.file.delete({
    where: {
      id: fileId,
    },
  });
};