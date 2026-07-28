import { Folder, File } from "@prisma/client";
import prisma from "../database/prisma.js";

type FolderTree = Folder & {
  children: {
    folders: FolderTree[];
    files: File[];
  };
};

const buildTree = async (
  folderId: string
): Promise<{
  folders: FolderTree[];
  files: File[];
}> => {
  const folders = await prisma.folder.findMany({
    where: {
      parentId: folderId,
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

  const files = await prisma.file.findMany({
    where: {
      folderId,
    },
    orderBy: {
      name: "asc",
    },
  });

  const children: FolderTree[] = await Promise.all(
    folders.map(async (folder) => ({
      ...folder,
      children: await buildTree(folder.id),
    }))
  );

  return {
    folders: children,
    files,
  };
};

export const getProjectTree = async (
  userId: string,
  projectId: string
): Promise<FolderTree[]> => {
  const project = await prisma.project.findFirst({
    where: {
      id: projectId,
      userId,
    },
  });

  if (!project) {
    throw new Error("Project not found");
  }

  const rootFolders = await prisma.folder.findMany({
    where: {
      projectId,
      parentId: null,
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

  const tree: FolderTree[] = await Promise.all(
    rootFolders.map(async (folder) => ({
      ...folder,
      children: await buildTree(folder.id),
    }))
  );

  return tree;
};