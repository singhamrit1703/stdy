import prisma from "../database/prisma.js";

export const createFileVersion = async (
  fileId: string,
  content: string
) => {
  const latest = await prisma.fileVersion.findFirst({
    where: {
      fileId,
    },
    orderBy: {
      version: "desc",
    },
  });

  const version = latest ? latest.version + 1 : 1;

  return prisma.fileVersion.create({
    data: {
      fileId,
      content,
      version,
    },
  });
};

export const getFileVersions = async (
  userId: string,
  fileId: string
) => {
  const file = await prisma.file.findFirst({
    where: {
      id: fileId,
      folder: {
        project: {
          owner: {
            id: userId,
          },
        },
      },
    },
  });

  if (!file) {
    throw new Error("File not found");
  }

  return prisma.fileVersion.findMany({
    where: {
      fileId,
    },
    orderBy: {
      version: "desc",
    },
  });
};

export const restoreFileVersion = async (
  userId: string,
  fileId: string,
  versionId: string
) => {
  const file = await prisma.file.findFirst({
    where: {
      id: fileId,
      folder: {
        project: {
          owner: {
            id: userId,
          },
        },
      },
    },
  });

  if (!file) {
    throw new Error("File not found");
  }

  const version = await prisma.fileVersion.findFirst({
    where: {
      id: versionId,
      fileId,
    },
  });

  if (!version) {
    throw new Error("Version not found");
  }

  await prisma.file.update({
    where: {
      id: fileId,
    },
    data: {
      content: version.content,
    },
  });

  return version;
};