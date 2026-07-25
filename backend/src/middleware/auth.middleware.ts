import { NextFunction, Request, Response } from "express";
import { verifyToken } from "../utils/jwt.js";

export function authenticate(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        res.status(401).json({
            success: false,
            message: "Authorization header missing",
        });
        return;
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
        res.status(401).json({
            success: false,
            message: "Token missing",
        });
        return;
    }

    try {
        const decoded = verifyToken(token) as {
            userId: string;
        };

        req.user = {
            userId: decoded.userId,
        };
        

        next();
    } catch {
        res.status(401).json({
            success: false,
            message: "Invalid token",
        });
    }
}