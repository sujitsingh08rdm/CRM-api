import mongoose from "mongoose";
import AuthModel from "../auth-service/auth.model";
import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: path.resolve(process.cwd(), ".env"),
});

console.log("DB exists:", !!process.env.DB);

const resetPassword = async () => {
  try {
    await mongoose.connect(process.env.DB!);

    const user = await AuthModel.findOne({
      // email: "your-email@gmail.com",
      email: "rahul@test.com",
    });

    if (!user) {
      console.log("User not found");
      return;
    }

    user.password = "NewPassword123";

    await user.save();

    console.log("Password reset successful");
  } catch (error) {
    console.error(error);
  } finally {
    await mongoose.disconnect();
  }
};

resetPassword();
