import { Request, Response } from "express";
import { getUsers } from "../services/user.service.js";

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