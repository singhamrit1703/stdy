import prisma from "../database/prisma.js";

export const createProject = async (
  userId: string,
  data: {
    name: string;
    description?: string;
    language?: string;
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

  return prisma.project.create({
    data: {
      name: data.name,
      description: data.description,
      language: data.language,
      userId,
      settings: {
        create: {},
      },
    },
    include: {
      settings: true,
    },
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
      folders: true,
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
    language?: string;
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