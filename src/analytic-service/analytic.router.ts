import { Router } from "express";
import { authMiddleware } from "../middleware/global.middleware";
import { analyticHealth, getOverview } from "./analytic.controller";

const AnalyticRouter = Router();

AnalyticRouter.get("/health", analyticHealth);
AnalyticRouter.get("/overview", authMiddleware, getOverview);

export default AnalyticRouter;
