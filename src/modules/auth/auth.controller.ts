import type { Request, Response } from "express";
import { authService } from "./auth.service";

const loginUser = async (req: Request, res: Response) => {
  try {
    const result = await authService.loginUserIntoDB(req.body);
    res.status(201).json({
      status: true,
      message: `User Login Successful`,
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: false,
      error: error.message,
      message: error.detail,
    });
  }
};

export const authController = {
  loginUser,
};
