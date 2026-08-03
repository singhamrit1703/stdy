import prisma from "../database/prisma.js";

export async function createTodayDay(userId: string, title?: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    throw new Error("User not found");
  }

  const existingDay = await prisma.day.findUnique({
    where: { userId_date: { userId, date: today } },
  });

  if (existingDay) {
    return { created: false, day: existingDay };
  }

  const lastDay = await prisma.day.findFirst({
    where: { userId },
    orderBy: { dayNumber: "desc" },
  });

  const nextDayNumber = lastDay ? lastDay.dayNumber + 1 : 1;

  const day = await prisma.day.create({
    data: {
      dayNumber: nextDayNumber,
      title: title || `Day ${nextDayNumber}`,
      date: today,
      userId,
    },
  });

  // ✅ Create the next project-local Day folder and store its ID on the Day
  if (user.defaultProjectId) {
    const folder = await createNextProjectDayFolder(user.defaultProjectId, today);
    if (folder) {
      await prisma.day.update({
        where: { id: day.id },
        data: { folderId: folder.id },
      });
    }
  }

  return { created: true, day };
}

// ✅ NEW: creates the next sequential Day folder for a project, returns the created folder
export async function createNextProjectDayFolder(projectId: string, date: Date) {
  const dayStart = new Date(date);
  dayStart.setHours(0, 0, 0, 0);
  const dayEnd = new Date(dayStart.getTime() + 24 * 60 * 60 * 1000);

  // Skip if this project already got a Day folder created today
  const alreadyToday = await prisma.folder.findFirst({
    where: {
      projectId,
      type: "DAY",
      createdAt: { gte: dayStart, lt: dayEnd },
    },
  });

  if (alreadyToday) return null;

  const existingCount = await prisma.folder.count({
    where: { projectId, type: "DAY" },
  });

  const nextLocalNumber = existingCount + 1;

  const folder = await prisma.folder.create({
    data: {
      name: `Day ${nextLocalNumber}`,
      type: "DAY",
      dayNumber: nextLocalNumber,
      parentId: null,
      projectId,
    },
  });

  return folder;
}

export async function getAllDays(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    throw new Error("User not found");
  }

  return prisma.day.findMany({
    where: {
      userId,
    },
    orderBy: {
      dayNumber: "asc",
    },
  });
}

export async function getTodayDay(userId: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    throw new Error("User not found");
  }

  return prisma.day.findUnique({
    where: {
      userId_date: {
        userId,
        date: today,
      },
    },
  });
}

export async function updateDay(
  userId: string,
  dayId: string,
  data: {
    title?: string;
    studyTime?: number;
    status?: "ACTIVE" | "COMPLETED" | "SKIPPED";
    topics?: string[];
    summary?: string;
  }
) {
  const day = await prisma.day.findFirst({
    where: {
      id: dayId,
      userId,
    },
  });

  if (!day) {
    throw new Error("Day not found");
  }

  if (data.studyTime !== undefined && data.studyTime < 0) {
    throw new Error("Study time cannot be negative");
  }

  // ✅ If title changes, update the folder name too
  if (data.title && data.title !== day.title && day.folderId) {
    await prisma.folder.update({
      where: { id: day.folderId },
      data: { name: `Day ${day.dayNumber} · ${data.title}` },
    });
  }

  return prisma.day.update({
    where: {
      id: dayId,
    },
    data,
  });
}

// ✅ Named types instead of inline nested generics — avoids parser issues
interface ActivityFileEntry {
  id: string;
  name: string;
  extension: string;
}

interface ActivityFolderEntry {
  id: string;
  name: string;
  files: ActivityFileEntry[];
}

interface ProjectEntry {
  project: { id: string; name: string };
  folders: Map<string, ActivityFolderEntry>;
}

// ✅ Get activity for a specific day — created OR edited that day
export async function getDayActivity(userId: string, date: string) {
  const parsedDate = new Date(date);
  parsedDate.setHours(0, 0, 0, 0);

  const dayEnd = new Date(parsedDate.getTime() + 24 * 60 * 60 * 1000);

  const files = await prisma.file.findMany({
    where: {
      project: {
        ownerId: userId,
      },
      OR: [
        { createdAt: { gte: parsedDate, lt: dayEnd } },
        { updatedAt: { gte: parsedDate, lt: dayEnd } },
      ],
    },
    include: {
      project: {
        select: {
          id: true,
          name: true,
        },
      },
      folder: {
        select: {
          id: true,
          name: true,
        },
      },
    },
    orderBy: {
      createdAt: "asc",
    },
  });

  const projectMap = new Map<string, ProjectEntry>();

  for (const file of files) {
    const projectId = file.projectId;
    const projectName = file.project.name;

    if (!projectMap.has(projectId)) {
      projectMap.set(projectId, {
        project: { id: projectId, name: projectName },
        folders: new Map<string, ActivityFolderEntry>(),
      });
    }

    const projectEntry = projectMap.get(projectId)!;
    const folderId = file.folderId || "root";
    const folderName = file.folder?.name || "Root";

    if (!projectEntry.folders.has(folderId)) {
      projectEntry.folders.set(folderId, {
        id: folderId,
        name: folderName,
        files: [],
      });
    }

    projectEntry.folders.get(folderId)!.files.push({
      id: file.id,
      name: file.name,
      extension: file.extension,
    });
  }

  return Array.from(projectMap.values()).map((entry) => ({
    project: entry.project,
    folders: Array.from(entry.folders.values()),
  }));
}

// ✅ Get day detail with files - uses folderId from Day record
export async function getDayDetail(userId: string, dayId: string) {
  const day = await prisma.day.findFirst({
    where: { id: dayId, userId },
    
  });

  if (!day) {
    throw new Error("Day not found");
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { defaultProjectId: true },
  });

  let codeFiles: { id: string; name: string; extension: string; updatedAt: Date }[] = [];
  let notes: { id: string; name: string; extension: string; updatedAt: Date }[] = [];

  // ✅ If the Day has a folderId, use it directly
  if (day.folderId) {
    const folder = await prisma.folder.findUnique({
      where: { id: day.folderId },
      include: { files: true },
    });

    if (folder) {
      for (const file of folder.files) {
        const entry = {
          id: file.id,
          name: file.name,
          extension: file.extension,
          updatedAt: file.updatedAt,
        };
        if (file.extension.toLowerCase() === "md" || file.extension.toLowerCase() === "txt") {
          notes.push(entry);
        } else {
          codeFiles.push(entry);
        }
      }
    }
  } else if (user?.defaultProjectId) {
    // ✅ Fallback: try to find the folder by dayNumber (backward compatibility)
    const folder = await prisma.folder.findFirst({
      where: {
        projectId: user.defaultProjectId,
        type: "DAY",
        dayNumber: day.dayNumber,
      },
      include: { files: true },
    });

    if (folder) {
      for (const file of folder.files) {
        const entry = {
          id: file.id,
          name: file.name,
          extension: file.extension,
          updatedAt: file.updatedAt,
        };
        if (file.extension.toLowerCase() === "md" || file.extension.toLowerCase() === "txt") {
          notes.push(entry);
        } else {
          codeFiles.push(entry);
        }
      }
    }
  }

  // Sort files by name
  codeFiles.sort((a, b) => a.name.localeCompare(b.name));
  notes.sort((a, b) => a.name.localeCompare(b.name));

  return {
    day,
    projectId: user?.defaultProjectId ?? null,
    folderId: day.folderId,
    codeFiles,
    notes,
  };
}

// ✅ Update day details
export async function updateDayDetails(
  userId: string,
  dayId: string,
  data: { title?: string; topics?: string[]; summary?: string }
) {
  const day = await prisma.day.findFirst({
    where: { id: dayId, userId },
  });

  if (!day) {
    throw new Error("Day not found");
  }

  const updated = await prisma.day.update({
    where: { id: dayId },
    data,
  });

  // ✅ Sync folder name if title changed
  if (data.title && data.title !== day.title && day.folderId) {
    await prisma.folder.update({
      where: { id: day.folderId },
      data: { name: `Day ${day.dayNumber} · ${data.title}` },
    });
  }

  return updated;
}