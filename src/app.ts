import dotenv from "dotenv";
dotenv.config();

import express, { Request, Response } from "express";
import mongoose from "mongoose";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";

import AuthRouter from "./auth-service/auth.router";
import { errorHandler, notFound } from "./middleware/global.middleware";
import LeadRouter from "./leads-service/lead.router";
import ContactRouter from "./contact-service/contact.router";
import TaskRouter from "./task-service/task.router";
import NoteRouter from "./note-service/note.router";
import AnalyticRouter from "./analytic-service/analytic.router";
import AiRouter from "./ai-service/ai.router";

mongoose
  .connect(process.env.DB!)
  .then(() => console.log("Connected to DB"))
  .catch((err) => console.log("Error connecting to Db -> ", err));

const app = express();

app.use(cors({ origin: process.env.CLIENT, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(morgan("dev"));
app.use(cookieParser());
app.use(helmet());

// rate limiter
const limit = rateLimit({
  windowMs: 600000,
  max: 100,
  message: "Too Many Requests",
  standardHeaders: true,
  legacyHeaders: false,
});

// Listen to port
app.listen(process.env.PORT, () => {
  console.log(`Server is running on PORT -> ${process.env.PORT}`);
});

// Routes
app.get("/api/health", (_req: Request, res: Response) =>
  res.status(200).json({
    success: true,
    message: "CRM services are running fine",
    service: "CRM ",
    timestamp: new Date().toISOString(),
  }),
);

app.use("/api/auth", limit, AuthRouter);
app.use("/api/leads", LeadRouter);
app.use("/api/contacts", ContactRouter);
app.use("/api/tasks", TaskRouter);
app.use("/api/notes", NoteRouter);
app.use("/api/analytics", AnalyticRouter);
app.use("/api/ai", AiRouter);

// error handling
app.use(errorHandler);
app.use(notFound);
