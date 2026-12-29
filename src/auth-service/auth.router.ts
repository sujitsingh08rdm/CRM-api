import { Router } from "express";
import {
  authHealth,
  changePassword,
  getSession,
  login,
  logout,
  refreshToken,
  signup,
  updateProfile,
} from "./auth.controller";
import { RefreshMiddleware } from "./auth.middleware";
import { loginDtoSchema, signupDtoSchema } from "./auth.dto";
import { authMiddleware, DtoMiddleware } from "../middleware/global.middleware";

const AuthRouter = Router();

AuthRouter.get("/health", authHealth);
AuthRouter.post("/register", DtoMiddleware(signupDtoSchema), signup);
AuthRouter.post("/login", DtoMiddleware(loginDtoSchema), login);
AuthRouter.get("/session", authMiddleware, getSession);
AuthRouter.post("/refresh-token", RefreshMiddleware, refreshToken);
AuthRouter.post("/logout", logout);
AuthRouter.put("/update-user", authMiddleware, updateProfile);
AuthRouter.put("/change-password", authMiddleware, changePassword);

export default AuthRouter;
