import { Request, Response } from "express";

export const taskHealth = (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Task service is running successfully",
    service: "Task",
    timestamp: new Date().toISOString(),
  });
};
