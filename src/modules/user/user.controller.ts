import type { Request, Response } from "express";
import { userService } from "./user.service";

const createUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.createUserIntoDB(req.body);
    res.status(201).json({
      status: true,
      message: "new user created",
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

const getAllUsers = async (req: Request, res: Response) => {
  try {
    const result = await userService.getAllUsersFromDB();
    res.status(201).json({
      status: true,
      message: "users data fetched",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      status: false,
      error: error.message,
      message: error.detail,
    });
  }
};

const getUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await userService.getUserFromDB(id as string);
    if (result.rows.length === 0) {
      res.status(404).json({
        status: false,
        message: `user-${id} doesn't exist`,
        data: {},
      });
    }
    res.status(201).json({
      status: true,
      message: `user-${id} data fetched`,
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

const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await userService.updateUserIntoDB(req.body, id as string);
    if (result.rows.length === 0) {
      res.status(404).json({
        status: false,
        message: `user-${id} doesn't exist`,
      });
    }
    res.status(201).json({
      status: true,
      message: `user-${id} data updated`,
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

const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await userService.deleteUserFromDB(id as string);
    if (result.rowCount === 0) {
      res.status(404).json({
        status: false,
        message: `user-${id} doesn't exist`,
      });
    }

    res.status(201).json({
      status: true,
      message: `user-${id} data deleted`,
    });
  } catch (error: any) {
    res.status(500).json({
      status: false,
      error: error.message,
      message: error.detail,
    });
  }
};

export const userController = {
  createUser,
  getAllUsers,
  getUser,
  updateUser,
  deleteUser,
};
