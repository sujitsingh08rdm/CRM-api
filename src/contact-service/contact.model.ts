import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    owner: {
      ref: "Auth",
      type: mongoose.Types.ObjectId,
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: [true, "Contact name is required"],
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: "",
    },
    phone: {
      type: String,
      trim: true,
      default: "",
    },
    company: { type: String, trim: true, default: "" },
    title: { type: String, trim: true, default: "" },
    tags: [{ type: String, trim: true }],
    note: { type: String, default: "" },
    favorite: { type: Boolean, default: false },
  },
  { timestamps: true },
);

contactSchema.index({ name: "text", email: "text", company: "text" });

export const Contact = mongoose.model("Contact", contactSchema);
