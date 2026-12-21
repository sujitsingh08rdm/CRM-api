import mongoose from "mongoose";
import { LEAD_PRIORITIES, LEAD_SOURCE, LEAD_STATUSES } from "./lead.enum";

const leadSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Types.ObjectId,
      ref: "Auth",
      required: true,
    },
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: "",
      unique: true,
    },
    phone: {
      type: String,
      trim: true,
      default: "",
    },
    company: { type: String, trim: true, default: "" },
    status: {
      type: String,
      enum: Object.values(LEAD_STATUSES),
      default: LEAD_STATUSES.NEW,
    },
    priority: {
      type: String,
      enum: Object.values(LEAD_PRIORITIES),
      default: LEAD_PRIORITIES.MEDIUM,
    },
    source: {
      type: String,
      enum: Object.values(LEAD_SOURCE),
      default: LEAD_SOURCE.OTHER,
    },
    notes: { type: String, default: "" },
    tags: [{ type: String, trim: true }],
    order: { type: Number, default: 0 },
    value: { type: Number, default: 0, min: 0 },
    // aiSummary: { type: String, default: "" },
    // aiRiskScore: { type: Number, default: null },
  },
  { timestamps: true },
);

leadSchema.index({ owner: 1, status: 1 });

export const Lead = mongoose.model("Lead", leadSchema);
