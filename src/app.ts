import express, { type Request, type Response } from "express";
const app = express();
import { pool } from "./db";
import { userRoute } from "./modules/user/user.route";

app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req: Request, res: Response) => {
  //   res.send('Hello, Express!')
  res.status(200).json({
    name: "Express Server",
    author: "A2MA1N",
  });
});

app.use("/api/users", userRoute);

export default app;
