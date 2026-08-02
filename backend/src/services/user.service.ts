import prisma from "../database/prisma.js";
import { createNextProjectDayFolder } from "./day.service.js";

export async function getUsers() {
    const users = await prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            createdAt: true,
        },
    });

    return users;
}

export async function setDefaultProject(userId: string, projectId: string) {
  const project = await prisma.project.findFirst({
    where: { id: projectId, ownerId: userId },
  });

  if (!project) {
    throw new Error("Project not found");
  }

  const user = await prisma.user.update({
    where: { id: userId },
    data: { defaultProjectId: projectId },
    select: { id: true, name: true, email: true, defaultProjectId: true },
  });

  // ✅ Ensure today's folder exists in the newly-chosen default project
  await createNextProjectDayFolder(projectId, new Date());

  return user;
}

export async function getCurrentUser(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, name: true, email: true, defaultProjectId: true },
  });

  if (!user) {
    throw new Error("User not found");
  }

  return user;
}