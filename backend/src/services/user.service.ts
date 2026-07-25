import prisma from "../database/prisma.js";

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