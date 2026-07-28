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
      userId,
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
        userId,
        settings: {
          create: {},
        },
      },
      include: {
        settings: true,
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
      userId,
    },
    include: {
      settings: true,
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
      userId,
    },
    include: {
      settings: true,
      folders: {
        include: {
          children: true,
          files: true,
        },
      },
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
      userId,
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
      userId,
    },
  });

  if (!project) {
    throw new Error("Project not found");
  }

  return prisma.project.delete({
    where: {
      id: projectId,
    },
  });
};