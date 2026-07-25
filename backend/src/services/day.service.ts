import prisma from "../database/prisma.js";

export async function createTodayDay(userId: string) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existingDay = await prisma.day.findUnique({
        where: {
            userId_date: {
                userId,
                date: today,
            },
        },
    });

    if (existingDay) {
        return {
            created: false,
            day: existingDay,
        };
    }

    const lastDay = await prisma.day.findFirst({
        where: {
            userId,
        },
        orderBy: {
            dayNumber: "desc",
        },
    });

    const nextDayNumber = lastDay ? lastDay.dayNumber + 1 : 1;

    const day = await prisma.day.create({
        data: {
            dayNumber: nextDayNumber,
            title: `Day ${nextDayNumber}`,
            date: today,
            userId,
        },
    });

    return {
        created: true,
        day,
    };
}

export async function getAllDays(userId: string) {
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

    return prisma.day.update({
        where: {
            id: dayId,
        },
        data,
    });
}