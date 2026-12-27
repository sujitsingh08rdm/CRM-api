import { ApiError } from "../utils/api-error";
import { Note } from "./note.model";

export const getNotes = async (filters: any) => {
  const notes = await Note.find(filters)
    .sort({
      pinned: -1,
      createdAt: -1,
    })
    .populate("lead", "name email company")
    .populate("contact", "name email company");
  return { notes, message: "Notes fetched successfully" };
};

export const createNote = async (ownerId: string, payload: any) => {
  const note = await Note.create({ ...payload, owner: ownerId });
  return { note, message: "Notes added successfully" };
};

export const updateNote = async (
  noteId: string,
  ownerId: string,
  payload: any,
) => {
  const note = await Note.findOneAndUpdate(
    { _id: noteId, owner: ownerId },
    payload,
    { new: true, runValidators: true },
  );
  if (!note) {
    throw new ApiError(404, "No Note Found");
  }
  return { note, message: "Note updated successfully" };
};

export const deleteNote = async (noteId: string, ownerId: string) => {
  const data = await Note.findOneAndDelete({ _id: noteId, owner: ownerId });
  if (!data) {
    throw new ApiError(404, "No Note Found");
  }
  return { message: "Note deleted successfully" };
};
