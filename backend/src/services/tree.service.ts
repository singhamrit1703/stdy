import prisma from "../database/prisma.js";

type FileModel = Awaited<ReturnType<typeof prisma.file.findMany>>[number];
type FolderRecord = Awaited<ReturnType<typeof prisma.folder.findMany>>[number];

type FolderTree = FolderRecord & {
  children: {
    folders: FolderTree[];
    files: FileModel[];
  };
};

const MAX_DEPTH = 50;

const buildTree = async (
  folderId: string,
  depth: number = 0
): Promise<{
  folders: FolderTree[];
  files: FileModel[];
}> => {
  if (depth > MAX_DEPTH) {
    return { folders: [], files: [] };
  }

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
      children: await buildTree(folder.id, depth + 1),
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
      owner: {
        id: userId,
      },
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