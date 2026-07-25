import prisma from "../database/prisma.js";

export async function createNote(
    userId: string,
    dayId: string,
    title: string,
    content: string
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

    return prisma.note.create({
        data: {
            title,
            content,
            dayId,
        },
    });
}

export async function getNotes(userId: string, dayId: string) {
    const day = await prisma.day.findFirst({
        where: {
            id: dayId,
            userId,
        },
    });

    if (!day) {
        throw new Error("Day not found");
    }

    return prisma.note.findMany({
        where: {
            dayId,
        },
        orderBy: {
            createdAt: "asc",
        },
    });
}

export async function getNote(userId: string, noteId: string) {
    const note = await prisma.note.findFirst({
        where: {
            id: noteId,
            day: {
                userId,
            },
        },
    });

    if (!note) {
        throw new Error("Note not found");
    }

    return note;
}

export async function updateNote(
    userId: string,
    noteId: string,
    data: {
        title?: string;
        content?: string;
    }
) {
    const note = await prisma.note.findFirst({
        where: {
            id: noteId,
            day: {
                userId,
            },
        },
    });

    if (!note) {
        throw new Error("Note not found");
    }

    return prisma.note.update({
        where: {
            id: noteId,
        },
        data,
    });
}

export async function deleteNote(
    userId: string,
    noteId: string
) {
    const note = await prisma.note.findFirst({
        where: {
            id: noteId,
            day: {
                userId,
            },
        },
    });

    if (!note) {
        throw new Error("Note not found");
    }

    await prisma.note.delete({
        where: {
            id: noteId,
        },
    });

    return {
        message: "Note deleted successfully",
    };
}