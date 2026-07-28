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

  if (data.parentId) {
    const parent = await prisma.folder.findFirst({
      where: {
        id: data.parentId,
        projectId,
      },
    });

    if (!parent) {
      throw new Error("Parent folder not found");
    }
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
      type: "NORMAL",
      dayNumber: null,
      parentId: data.parentId ?? null,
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
    orderBy: [
      {
        dayNumber: "asc",
      },
      {
        name: "asc",
      },
    ],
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
    parentId?: string;
  }
) => {
  const folder = await prisma.folder.findFirst({
    where: {
      id: folderId,
      project: {
        userId,
      },
    },
    select: {
      id: true,
      projectId: true,
      parentId: true,
      type: true,
    },
  });

  if (!folder) {
    throw new Error("Folder not found");
  }

  if (folder.type === "DAY" && data.parentId !== undefined) {
    throw new Error("Day folders cannot be moved.");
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
    select: {
      id: true,
      projectId: true,
      parentId: true,
      type: true,
    },
  });

  if (!folder) {
    throw new Error("Folder not found");
  }

  if (folder.type === "DAY") {
    throw new Error("Day folders cannot be deleted.");
  }

  return prisma.folder.delete({
    where: {
      id: folderId,
    },
  });
};