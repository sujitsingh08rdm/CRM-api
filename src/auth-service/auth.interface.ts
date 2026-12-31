import { Request } from "express";
import { Document, Types } from "mongoose";

export interface AuthModelInterface extends Document {
  name: string;
  email: string;
  password: string;
  company: string;
  refreshToken: string | null;
  refreshTokenExpiresAt: Date | null;
}

export interface SessionPayloadInterface {
  id: string | Types.ObjectId;
  name: string;
  email: string;
  company: string;
}

export interface UserResponseInterface {
  id: string;
  name: string;
  email: string;
}

export interface SessionRequest extends Request {
  session?: SessionPayloadInterface;
}
