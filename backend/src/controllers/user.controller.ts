import { Request, Response } from "express";
import { createUser, getUsers } from "../services/user.service.js";

export async function createUserController(
    req: Request,
    res: Response
) {
    try {
        const { name, email } = req.body;

        const user = await createUser(name, email);

        res.status(201).json({
            success: true,
            user,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to create user",
        });
    }
}


export async function getUsersController(
    req: Request,
    res: Response
) {
    try {
        const users = await getUsers();

        res.status(200).json({
            success: true,
            users,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to fetch users",
        });
    }
}