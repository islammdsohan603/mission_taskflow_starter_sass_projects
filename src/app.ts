import cookieParser from "cookie-parser";
import cors from "cors";
import express, { type Request, type Response } from "express";

export const app = express();

const corsOptions = {
  origin: ["http://localhost:3000"],
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Taskflow API",
    author: "MD.SOHANG ENGINEER",
  });
});
