import { FileType } from "@prisma/client";
import prisma from "../database/prisma.js";

export const createFile = async (
  userId: string,
  folderId: string,
  data: {
    name: string;
    extension: FileType;
    content?: string;
  }
) => {
  const folder = await prisma.folder.findFirst({
    where: {
      id: folderId,
      project: {
        userId,
      },
    },
  });

  if (!folder) {
    throw new Error("Folder not found");
  }

  const existingFile = await prisma.file.findFirst({
    where: {
      folderId,
      name: data.name,
    },
  });

  if (existingFile) {
    throw new Error("File already exists.");
  }

  return prisma.file.create({
    data: {
      name: data.name,
      extension: data.extension,
      content: data.content ?? "",
      folderId,
    },
  });
};

export const getFiles = async (
  userId: string,
  folderId: string
) => {
  const folder = await prisma.folder.findFirst({
    where: {
      id: folderId,
      project: {
        userId,
      },
    },
  });

  if (!folder) {
    throw new Error("Folder not found");
  }

  return prisma.file.findMany({
    where: {
      folderId,
    },
    orderBy: {
      name: "asc",
    },
  });
};

export const getFile = async (
  userId: string,
  fileId: string
) => {
  const file = await prisma.file.findFirst({
    where: {
      id: fileId,
      folder: {
        project: {
          userId,
        },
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
    extension?: FileType;
    content?: string;
    isPinned?: boolean;
    isFavorite?: boolean;
    folderId?: string;
  }
) => {
  const file = await prisma.file.findFirst({
    where: {
      id: fileId,
      folder: {
        project: {
          userId,
        },
      },
    },
  });

  if (!file) {
    throw new Error("File not found");
  }

  if (data.folderId) {
    const folder = await prisma.folder.findFirst({
      where: {
        id: data.folderId,
        project: {
          userId,
        },
      },
    });

    if (!folder) {
      throw new Error("Destination folder not found");
    }
  }

  return prisma.file.update({
    where: {
      id: fileId,
    },
    data,
  });
};

export const deleteFile = async (
  userId: string,
  fileId: string
) => {
  const file = await prisma.file.findFirst({
    where: {
      id: fileId,
      folder: {
        project: {
          userId,
        },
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