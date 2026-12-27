import mongoose, { model } from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Types.ObjectId,
      ref: "Auth",
      required: true,
      index: true,
    },
    content: { type: String, required: [true, "Note Content is required"] },
    lead: { type: mongoose.Types.ObjectId, ref: "Lead", default: null },
    contact: { type: mongoose.Types.ObjectId, ref: "Contact", default: null },
    pinned: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export const Note = model("Note", noteSchema);
