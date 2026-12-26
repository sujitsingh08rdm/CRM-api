import { Router } from "express";
import { taskHealth } from "./task.controller";

const TaskRouter = Router();

TaskRouter.get("/health", taskHealth);

export default TaskRouter;
