import { Schema, model } from "mongoose";
import bcrypt from "bcrypt";
import { AuthModelInterface } from "./auth.interface";

const schema = new Schema<AuthModelInterface>(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true },
    company: { type: String, required: true },
    refreshToken: { type: String, default: null },
    refreshTokenExpiresAt: { type: Date, default: null },
  },
  { timestamps: true },
);

// Hash password only when modified.
schema.pre("save", async function () {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 12);
  }
});

const AuthModel = model<AuthModelInterface>("Auth", schema);

export default AuthModel;
