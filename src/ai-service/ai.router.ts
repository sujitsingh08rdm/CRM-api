import { Router } from "express";
import { authMiddleware } from "../middleware/global.middleware";
import {
  AiHealth,
  generateEmailDraft,
  leadSummary,
  salesInsight,
} from "./ai.controller";

const AiRouter = Router();

AiRouter.post("/sales-insights", authMiddleware, salesInsight);
AiRouter.post("/generate-email", authMiddleware, generateEmailDraft);
AiRouter.post("/lead-summary", authMiddleware, leadSummary);
// AiRouter.get("/health", AiHealth);

export default AiRouter;
