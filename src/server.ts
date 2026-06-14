import express, { type Request, type Response } from "express";
const app = express();
const port = config.port;
import { Pool } from "pg";
import config from "./config";

app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

const pool = new Pool({
  connectionString:config.connection_string,
});

const initDB = async () => {
  try {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS users(
        id SERIAL PRIMARY KEY,
        name VARCHAR(30),
        email VARCHAR(30) UNIQUE NOT NULL,
        phone INT NOT NULL,
        age INT NOT NULL,
        password VARCHAR(20) NOT NULL,
        is_active BOOLEAN DEFAULT true,

        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
        )
            `);
    console.log("Database connected successfully!");
  } catch (error) {
    console.log(error);
  }
};
initDB();

app.get("/", (req: Request, res: Response) => {
  //   res.send('Hello, Express!')
  res.status(200).json({
    name: "Express Server",
    author: "A2MA1N",
  });
});

app.get("/api/users", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`
    SELECT * FROM users`);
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
});

app.post("/api/users", async (req: Request, res: Response) => {
  const { name, email, phone, age, password } = req.body;

  try {
    const result = await pool.query(
      `
    INSERT INTO users(name,email,phone,age,password) VALUES($1,$2,$3,$4,$5) RETURNING *
    `,
      [name, email, phone, age, password],
    );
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
});

app.get("/api/users/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `
      SELECT * FROM users WHERE id=$1`,
      [id],
    );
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
});

app.put("/api/users/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, phone, age, password, is_active } = req.body;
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
      [name, phone, age, password, is_active, id],
    );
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
});

app.delete("/api/users/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `
      DELETE FROM users WHERE id=$1`,
      [id],
    );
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
});

app.listen(port, () => {
  console.log(`The Express Server is running on port ${port}`);
});
