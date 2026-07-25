import prisma from "../database/prisma.js";
import bcrypt from "bcrypt";

export async function registerUser(
    name: string,
    email: string,
    password: string
) {
    const existingUser = await prisma.user.findUnique({
        where: {
            email,
        },
    });

    if (existingUser) {
        throw new Error("Email already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
    data: {
        name,
        email,
        password: hashedPassword,
    },
    select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
    },
});

return user;

}

import { generateToken } from "../utils/jwt.js";

export async function loginUser(
    email: string,
    password: string
) {
const user = await prisma.user.findUnique({
    where: {
        email,
    },
    select: {
        id: true,
        name: true,
        email: true,
        password: true,
    },
});

    if (!user) {
        throw new Error("Invalid email or password");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        throw new Error("Invalid email or password");
    }

    const token = generateToken(user.id);

    return {
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
        },
    };
}