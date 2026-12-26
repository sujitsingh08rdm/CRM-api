import { Request, Response } from "express";
import { SessionRequest } from "../auth-service/auth.interface";
import asyncHandler from "../utils/async-handler";
import { ApiError } from "../utils/api-error";
import * as taskService from "./task.service";

export const getTasks = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    if (!req.session) {
      throw new ApiError(401, "Unauthorized");
    }
    const { status, priority, relatedLead } = req.query;
    const filters: any = { owner: req.session.id };

    if (status) {
      filters.status = status;
    }
    if (priority) {
      filters.priority = priority;
    }
    if (relatedLead) {
      filters.relatedLead = relatedLead;
    }

    const result = await taskService.getTasks(filters);
    res.status(201).json({ ...result, success: true });
  },
);

export const createTask = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    if (!req.session) {
      throw new ApiError(401, "Unauthorized");
    }
    const result = await taskService.createTask(
      req.session.id as string,
      req.body,
    );
    res.status(201).json({ ...result, success: true });
  },
);

export const updateTask = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    if (!req.session) {
      throw new ApiError(401, "Unauthorized");
    }
    const result = await taskService.updateTask(
      req.session.id as string,
      req.params.taskId as string,
      req.body,
    );
    res.status(201).json({ ...result, success: true });
  },
);

export const deleteTask = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    if (!req.session) {
      throw new ApiError(401, "Unauthorized");
    }
    const result = await taskService.deleteTask(
      req.session.id as string,
      req.params.taskId as string,
    );
    res.status(201).json({ ...result, success: true });
  },
);

export const taskHealth = (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Task service is running successfully",
    service: "Task",
    timestamp: new Date().toISOString(),
  });
};
