import { Router } from "express";
import {
  getTasks,
  createTask,
  deleteTask,
  taskHealth,
  updateTask,
} from "./task.controller";
import { authMiddleware } from "../middleware/global.middleware";

const TaskRouter = Router();

TaskRouter.get("/health", taskHealth);
TaskRouter.get("/", authMiddleware, getTasks);
TaskRouter.post("/", authMiddleware, createTask);
TaskRouter.put("/:taskId", authMiddleware, updateTask);
TaskRouter.delete("/:taskId", authMiddleware, deleteTask);

export default TaskRouter;
