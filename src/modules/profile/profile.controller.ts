import type { Request, Response } from "express";
import { profileService } from "./profile.service";

const createProfile = async (req: Request, res: Response) => {
  try {
    const result = await profileService.createProfileIntoDB(req.body);
    res.status(201).json({
      status: true,
      message: `profile of user-${req.body.user_id} created`,
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      status: false,
      error: error.message,
      message: error.detail,
    });
  }
};

export const profileController = {
  createProfile,
};
