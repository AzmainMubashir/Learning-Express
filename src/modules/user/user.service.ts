import bcrypt from "bcryptjs";
import { pool } from "../../db";
import type { IUser } from "./user.interface";

const createUserIntoDB = async (payLoad: IUser) => {
  const { name, email, phone, age, password } = payLoad;
  const hashPassword = await bcrypt.hash(password, 10);

  const result = await pool.query(
    `
    INSERT INTO users(name,email,phone,age,password) 
    VALUES($1,$2,$3,$4,$5) 
    RETURNING *
    `,
    [name, email, phone, age, hashPassword],
  );
  delete result.rows[0].password;
  return result;
};

const getAllUsersFromDB = async () => {
  const result = await pool.query(`
    SELECT * FROM users`);
  result.rows.forEach((data) => delete data.password);

  return result;
};

const getUserFromDB = async (id: string) => {
  const result = await pool.query(
    `
      SELECT * FROM users WHERE id=$1`,
    [id],
  );
  delete result.rows[0].password;
  return result;
};

const updateUserIntoDB = async (payLoad: IUser, id: string) => {
  const { name, phone, age, password, is_active } = payLoad;
  const hashPassword = await bcrypt.hash(password, 10);

  const result = await pool.query(
    `
      UPDATE users 
      SET 
       name=COALESCE($1, name),
       phone=COALESCE($2, phone), 
       age=COALESCE($3, age), 
       password=COALESCE($4, password),
       is_active=COALESCE($5, is_active),
       updated_at = NOW()
      WHERE id=$6 RETURNING *`,
    [name, phone, age, hashPassword, is_active, id],
  );
  delete result.rows[0].password;
  return result;
};

const deleteUserFromDB = async (id: string) => {
  const result = await pool.query(
    `
      DELETE FROM users WHERE id=$1`,
    [id],
  );
  return result;
};

export const userService = {
  createUserIntoDB,
  getAllUsersFromDB,
  getUserFromDB,
  updateUserIntoDB,
  deleteUserFromDB,
};
