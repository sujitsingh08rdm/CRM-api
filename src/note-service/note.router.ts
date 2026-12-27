import { Router } from "express";
import {
  createNote,
  deleteNote,
  getNotes,
  noteHealth,
  updateNote,
} from "./note.controller";
import { authMiddleware } from "../middleware/global.middleware";

const NoteRouter = Router();

NoteRouter.get("/health", noteHealth);
NoteRouter.get("/", authMiddleware, getNotes);
NoteRouter.post("/", authMiddleware, createNote);
NoteRouter.put("/:noteId", authMiddleware, updateNote);
NoteRouter.delete("/:noteId", authMiddleware, deleteNote);

export default NoteRouter;
