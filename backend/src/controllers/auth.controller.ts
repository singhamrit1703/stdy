import { Request, Response } from "express";

import {
  registerUser,
  loginUser,
} from "../services/auth.service.js";

import {
  successResponse,
  errorResponse,
} from "../utils/response.js";

export async function register(req: Request, res: Response) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return errorResponse(
        res,
        400,
        "Name, email and password are required"
      );
    }

    const user = await registerUser(
      name,
      email,
      password
    );

    return successResponse(
      res,
      201,
      "User created successfully",
      user
    );
  } catch (error) {
    if (error instanceof Error) {
      return errorResponse(
        res,
        400,
        error.message
      );
    }

    return errorResponse(
      res,
      500,
      "Registration failed"
    );
  }
}

export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return errorResponse(
        res,
        400,
        "Email and password are required"
      );
    }

    const result = await loginUser(
      email,
      password
    );

    return successResponse(
      res,
      200,
      "Login successful",
      result
    );
  } catch (error) {
    if (error instanceof Error) {
      return errorResponse(
        res,
        401,
        error.message
      );
    }

    return errorResponse(
      res,
      500,
      "Login failed"
    );
  }
}