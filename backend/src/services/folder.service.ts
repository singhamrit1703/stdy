import prisma from "../database/prisma.js";

export const createFolder = async (
  userId: string,
  projectId: string,
  data: {
    name: string;
    type?: "NORMAL" | "DAY";
    dayNumber?: number;
    parentId?: string | null;
  }
) => {
  const project = await prisma.project.findFirst({
    where: {
      id: projectId,
      owner: {
        id: userId,
      },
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

  return prisma.folder.create({
    data: {
      name: data.name,
      type: data.type || "NORMAL",
      dayNumber: data.dayNumber,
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
      owner: {
        id: userId,
      },
    },
  });

  if (!project) {
    throw new Error("Project not found");
  }

  return prisma.folder.findMany({
    where: {
      projectId,
    },
    orderBy: [
      {
        type: "asc",
      },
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
        owner: {
          id: userId,
        },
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
    parentId?: string | null;
  }
) => {
  const folder = await prisma.folder.findFirst({
    where: {
      id: folderId,
      project: {
        owner: {
          id: userId,
        },
      },
    },
  });

  if (!folder) {
    throw new Error("Folder not found");
  }

  // Block renaming DAY folders
  if (folder.type === "DAY" && data.name && data.name !== folder.name) {
    throw new Error("Day folders cannot be renamed");
  }

  if (data.parentId) {
    const parent = await prisma.folder.findFirst({
      where: {
        id: data.parentId,
        projectId: folder.projectId,
      },
    });

    if (!parent) {
      throw new Error("Parent folder not found");
    }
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
        owner: {
          id: userId,
        },
      },
    },
  });

  if (!folder) {
    throw new Error("Folder not found");
  }

  // Block deleting DAY folders
  if (folder.type === "DAY") {
    throw new Error("Day folders cannot be deleted");
  }

  return prisma.folder.delete({
    where: {
      id: folderId,
    },
  });
};