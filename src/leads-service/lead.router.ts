import { Router } from "express";
import {
  createLead,
  deleteLead,
  getLeadById,
  getLeads,
  leadHealth,
  reorderLead,
  updateLead,
} from "./lead.controller";
import { authMiddleware } from "../middleware/global.middleware";

const LeadRouter = Router();

LeadRouter.get("/health", leadHealth);
LeadRouter.get("/", authMiddleware, getLeads);
LeadRouter.post("/", authMiddleware, createLead);
LeadRouter.get("/:leadId", authMiddleware, getLeadById);
LeadRouter.put("/:leadId", authMiddleware, updateLead);
LeadRouter.delete("/:leadId", authMiddleware, deleteLead);
LeadRouter.patch("/reorder", authMiddleware, reorderLead);

export default LeadRouter;
