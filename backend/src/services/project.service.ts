import prisma from "../database/prisma.js";

export const createProject = async (
  userId: string,
  data: {
    name: string;
    description?: string;
  }
) => {
  const existingProject = await prisma.project.findFirst({
    where: {
      owner: {
        id: userId,
      },
      name: data.name,
    },
  });

  if (existingProject) {
    throw new Error("Project already exists.");
  }

  return prisma.$transaction(async (tx) => {
    const project = await tx.project.create({
      data: {
        name: data.name,
        description: data.description,
        owner: {
          connect: {
            id: userId,
          },
        },
      },
    });

    await tx.folder.create({
      data: {
        name: "Day 1",
        type: "DAY",
        dayNumber: 1,
        parentId: null,
        projectId: project.id,
      },
    });

    return project;
  });
};

export const getProjects = async (userId: string) => {
  return prisma.project.findMany({
    where: {
      owner: {
        id: userId,
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const getProject = async (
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
    include: {
      folders: {
        include: {
          children: true,
          files: true,
        },
      },
      files: true,
    },
  });

  if (!project) {
    throw new Error("Project not found");
  }

  return project;
};

export const updateProject = async (
  userId: string,
  projectId: string,
  data: {
    name?: string;
    description?: string;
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

  return prisma.project.update({
    where: {
      id: projectId,
    },
    data,
  });
};

export const deleteProject = async (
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

  return prisma.$transaction(async (tx) => {
    // Clear defaultProjectId if it points to the project being deleted
    const user = await tx.user.findUnique({
      where: { id: userId },
      select: { defaultProjectId: true },
    });

    if (user?.defaultProjectId === projectId) {
      await tx.user.update({
        where: { id: userId },
        data: { defaultProjectId: null },
      });
    }

    return tx.project.delete({
      where: {
        id: projectId,
      },
    });
  });
};