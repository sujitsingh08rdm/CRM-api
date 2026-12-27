import { Request, Response } from "express";
import { SessionRequest } from "../auth-service/auth.interface";
import asyncHandler from "../utils/async-handler";
import { ApiError } from "../utils/api-error";
import * as noteService from "./note.service";

export const getNotes = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    if (!req.session) {
      throw new ApiError(401, "Unauthorized");
    }
    const { lead, contact, search } = req.params;
    const filters: any = { owner: req.session.id };

    if (lead) {
      filters.lead = lead;
    }
    if (contact) {
      filters.contact = contact;
    }
    if (search) {
      filters.content = new RegExp(search as string, "i");
    }

    const result = await noteService.getNotes(filters);
    res.status(201).json({ ...result, success: true });
  },
);

export const createNote = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    if (!req.session) {
      throw new ApiError(401, "Unauthorized");
    }
    const payload = req.body;
    const result = await noteService.createNote(
      req.session.id as string,
      payload,
    );
    res.status(201).json({ ...result, success: true });
  },
);

export const updateNote = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    if (!req.session) {
      throw new ApiError(401, "Unauthorized");
    }
    const payload = req.body;
    const { noteId } = req.params;
    const result = await noteService.updateNote(
      noteId as string,
      req.session.id as string,
      payload,
    );
    res.status(201).json({ ...result, success: true });
  },
);

export const deleteNote = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    if (!req.session) {
      throw new ApiError(401, "Unauthorized");
    }
    const { noteId } = req.params;
    const result = await noteService.deleteNote(
      noteId as string,
      req.session.id as string,
    );
    res.status(201).json({ ...result, success: true });
  },
);

export const noteHealth = (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Note service is running successfully",
    service: "Note",
    timestamp: new Date().toISOString(),
  });
};
