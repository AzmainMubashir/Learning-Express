import bcrypt from "bcryptjs";
import { pool } from "../../db";
import jwt from "jsonwebtoken";
import config from "../../config";

const loginUserIntoDB = async (payLoad: {
  email: string;
  password: string;
}) => {
  const { email, password } = payLoad;
  /*      1. check email exist in db
          2. check password is correct
          3. generate jwt token           */

  // ...email check...

  const userData = await pool.query(
    `SELECT * FROM users
    WHERE email=$1`,
    [email],
  );

  if (userData.rowCount === 0) {
    throw new Error(`Invalid Credentials!`);
  }

  const user = userData.rows[0];

  //   ...password check...
  const verifyPass = await bcrypt.compare(password, user.password);

  if (!verifyPass) {
    throw new Error(`Invalid Password`);
  }

  //   ...jwt token...
  const jwtPayload = {
    id: user.id,
    name: user.name,
    email: user.email,
    is_active: user.is_active,
  };

  const accessToken = await jwt.sign(jwtPayload, config.secret, {
    expiresIn: "1d",
  });

  return {accessToken};
};

export const authService = {
  loginUserIntoDB,
};
