import { Request, Response } from "express";
import {
    registerUser,
    loginUser,
} from "../services/auth.service.js";


export async function register(req: Request, res: Response) {

    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            res.status(400).json({
                success: false,
                message: "Name, email and password are required",
            });
            return;
        }

        const user = await registerUser(name, email, password);

        res.status(201).json({
            success: true,
            user,
        });

    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({
                success: false,
                message: error.message,
            });
            return;
        }

        res.status(500).json({
            success: false,
            message: "Registration failed",
        });
    }
}
export async function login(req: Request, res: Response) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            res.status(400).json({
                success: false,
                message: "Email and password are required",
            });
            return;
        }

        const result = await loginUser(email, password);

        res.status(200).json({
            success: true,
            ...result,
        });
    } catch (error) {
        if (error instanceof Error) {
            res.status(401).json({
                success: false,
                message: error.message,
            });
            return;
        }

        res.status(500).json({
            success: false,
            message: "Login failed",
        });
    }
}