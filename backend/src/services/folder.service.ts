import prisma from "../database/prisma.js";

export const createFolder = async (
  userId: string,
  projectId: string,
  data: {
    name: string;
    parentId?: string;
  }
) => {
  const project = await prisma.project.findFirst({
    where: {
      id: projectId,
      userId,
    },
  });

  if (!project) {
    throw new Error("Project not found");
  }

  const existingFolder = await prisma.folder.findFirst({
    where: {
      projectId,
      parentId: data.parentId ?? null,
      name: data.name,
    },
  });

  if (existingFolder) {
    throw new Error("Folder already exists.");
  }

  return prisma.folder.create({
    data: {
      name: data.name,
      parentId: data.parentId,
      projectId,
    },
  });
};

export const getFolders = async (
  userId: string,
  projectId: string
) => {
  const project = await prisma.project.findFirst({
    where: {
      id: projectId,
      userId,
    },
  });

  if (!project) {
    throw new Error("Project not found");
  }

  return prisma.folder.findMany({
    where: {
      projectId,
    },
    include: {
      children: true,
      files: true,
    },
    orderBy: {
      name: "asc",
    },
  });
};

export const getFolder = async (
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
    include: {
      children: true,
      files: true,
    },
  });

  if (!folder) {
    throw new Error("Folder not found");
  }

  return folder;
};

export const updateFolder = async (
  userId: string,
  folderId: string,
  data: {
    name?: string;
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

  return prisma.folder.update({
    where: {
      id: folderId,
    },
    data,
  });
};

export const deleteFolder = async (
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

  return prisma.folder.delete({
    where: {
      id: folderId,
    },
  });
};