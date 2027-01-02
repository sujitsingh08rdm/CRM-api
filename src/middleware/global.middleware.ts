import { NextFunction, Request, Response } from "express";
import { z, ZodType } from "zod";
import { SessionRequest } from "../auth-service/auth.interface";
import jwt from "jsonwebtoken";
import multer from "multer";
import { ApiError } from "../utils/api-error";
import { Error } from "mongoose";

// Validate request bodies before they reach the controller.
export const DtoMiddleware =
  (schema: ZodType) => (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const errors = z.flattenError(result.error).fieldErrors;
      const firstError = result.error.issues[0]?.message;

      res.status(400).json({
        success: false,
        message: firstError || "Please check the submitted fields",
        errors,
      });
      return;
    }

    req.body = result.data;
    next();
  };

// Auth Middleware
export const authMiddleware = async (
  req: SessionRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const token = req.cookies.accessToken;

    if (!token) {
      throw new Error("Unauthorized");
    }

    const payload = jwt.verify(
      token,
      process.env.AUTH_SECRET!,
    ) as jwt.JwtPayload;

    req.session = {
      id: payload.id,
      email: payload.email,
      name: payload.name,
      company: payload.company,
    };
    next();
  } catch (error) {
    if (error instanceof Error) {
      res.status(401).json({ message: error.message });
    }
  }
};

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (_req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

export const upload = multer({ storage });

export const notFound = (req: Request, res: Response, next: NextFunction) => {
  next(new ApiError(404, `Route Not Found : ${req.method} ${req.originalUrl}`));
};

export const errorHandler = (
  err: any,
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  // mongoose bad ObjectId
  if (err.name === "CastError") {
    statusCode = 400;
    message = `Invalid ${err.path}: ${err.value}`;
  }

  // mongoose duplicate key
  if (err.code === 11000) {
    statusCode = 409;
    const field = Object.keys(err.keyValue || {})[0] || "field";
    message = `A record with that ${field} already exists`;
  }

  // mongoose validation error
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((e: any) => e.message)
      .join(", ");
  }

  if (process.env.NODE_ENV !== "production") {
    console.log("🔥", err);
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV !== "production" ? { stack: err.stack } : {}),
  });
};
