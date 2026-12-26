import mongoose from "mongoose";
import { TASK_PRIORITIES, TASK_STATUS } from "./task.enum";

const taskSchema = new mongoose.Schema(
  {
    owner: {
      ref: "Auth",
      type: mongoose.Types.ObjectId,
      required: true,
      index: true,
    },
    relatedContact: {
      ref: "Contact",
      type: mongoose.Types.ObjectId,
      default: null,
    },
    relatedLead: {
      ref: "Lead",
      type: mongoose.Types.ObjectId,
      default: null,
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    description: { type: String, default: "" },
    dueDate: { type: Date, default: null },
    status: {
      type: String,
      enum: Object.values(TASK_STATUS),
      default: TASK_STATUS.PENDING,
    },
    priority: {
      type: String,
      enum: Object.values(TASK_PRIORITIES),
      default: TASK_PRIORITIES.MEDIUM,
    },
    completedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

export const Task = mongoose.model("Task", taskSchema);
