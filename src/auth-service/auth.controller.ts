import { CookieOptions, Request, Response } from "express";
import * as authService from "./auth.service";
import { SessionRequest } from "./auth.interface";
import asyncHandler from "../utils/async-handler";
import { ApiError } from "../utils/api-error";
import AuthModel from "./auth.model";
import bcrypt from "bcrypt";

const isProduction = process.env.NODE_ENV === "production";

// Tokens are HTTP-only: frontend JavaScript cannot read them.
const cookieOptions: CookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
  path: "/",
};

const setAuthCookies = (
  res: Response,
  tokens: { accessToken: string; refreshToken: string },
) => {
  res.cookie("accessToken", tokens.accessToken, {
    ...cookieOptions,
    maxAge: authService.getAccessTokenSeconds() * 1000,
  });
  res.cookie("refreshToken", tokens.refreshToken, {
    ...cookieOptions,
    maxAge: authService.getRefreshTokenMilliseconds(),
  });
};

const clearAuthCookies = (res: Response) => {
  res.clearCookie("accessToken", cookieOptions);
  res.clearCookie("refreshToken", cookieOptions);
};

export const signup = asyncHandler(async (req: Request, res: Response) => {
  await authService.signup(req.body);
  res.status(201).json({ message: "Signup successful", success: true });
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const result = await authService.login(req.body);
  setAuthCookies(res, result);
  // Never send access or refresh tokens in the response body.
  res.json({ message: "Login successful", user: result.user, success: true });
});

export const updateProfile = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    if (!req.session?.id) {
      throw new ApiError(401, "Unauthenticated");
    }

    const { name, company } = req.body;

    const user = await authService.updateProfile(req.session.id.toString(), {
      name,
      company,
    });

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user,
    });
  },
);

export const changePassword = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    const { currentPassword, newPassword } = req.body;

    // 1. Validate request body
    if (!currentPassword || !newPassword) {
      throw new ApiError(400, "All fields are required");
    }

    if (newPassword.length < 8) {
      throw new ApiError(400, "Password must be at least 8 characters");
    }

    if (!req.session?.id) {
      throw new ApiError(401, "Unauthenticated");
    }

    // 2. Get logged-in user's ID from session
    const userId = req.session.id;

    // 3. Find user
    const user = await AuthModel.findById(userId).select("+password");

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    // 4. Compare current password with hashed password
    const isPasswordValid = await bcrypt.compare(
      currentPassword,
      user.password,
    );

    if (!isPasswordValid) {
      throw new ApiError(400, "Current password is incorrect");
    }

    // IMPORANT : SINCE WE ARE ALREADY USING PRE SAVE FOR PASSWORD CHANGE IN SCHEMA DONT CHANGE IT HERE
    // // 5. Hash new password
    // const hashedPassword = await bcrypt.hash(newPassword, 12);

    // 6. Update password
    user.password = newPassword;
    await user.save();

    return res.status(200).json({
      message: "Password changed successfully",
      success: true,
    });
  },
);

export const getSession = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    if (!req.session?.id) {
      throw new ApiError(401, "Unauthenticated");
    }

    const user = await authService.getUserProfile(req.session.id.toString());

    res.status(200).json({
      success: true,
      user,
    });
  },
);

export const refreshToken = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    if (!req.session) {
      throw new ApiError(401, "Refresh session not found");
    }

    const result = await authService.refreshSession(req.session);
    setAuthCookies(res, result);
    res.json({ message: "Session refreshed", user: result.user });
  },
);

export const logout = asyncHandler(async (req: Request, res: Response) => {
  await authService.revokeRefreshToken(req.cookies?.refreshToken);
  clearAuthCookies(res);
  res.json({ message: "Logged out successfully" });
});

export const authHealth = (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Auth service is running successfully",
    service: "Auth",
    timestamp: new Date().toISOString(),
  });
  return;
};
