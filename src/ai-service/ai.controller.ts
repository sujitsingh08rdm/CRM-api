import { Response } from "express";
import { SessionRequest } from "../auth-service/auth.interface";
import asyncHandler from "../utils/async-handler";
import {
  generateEmail,
  generateLeadSummary,
  generateSalesInsight,
  isAIConfigured,
} from "./ai.service";
import { Lead } from "../leads-service/lead.model";
import { ApiError } from "../utils/api-error";

const resolveLead = async (req: any) => {
  if (req.body.leadId) {
    const lead = await Lead.findOne({
      _id: req.body.leadId,
      owner: req.session.id,
    });
    if (!lead) {
      throw new ApiError(400, "Lead Not Found");
    }
    return lead;
  }
  if (req.body.lead) {
    return req.body.lead;
  }
  throw new ApiError(400, "Provide a LeadId or an inline lead object");
};

export const leadSummary = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    if (!req.session) {
      throw new ApiError(401, "Unauthorized");
    }
    const lead = await resolveLead(req);
    const result = await generateLeadSummary(lead);

    if (req.body.leadId) {
      await Lead.updateOne(
        { _id: req.body.leadId, owner: req.session.id },
        { $set: { aiSummary: result.summary, aiRiskScore: result.riskScore } },
      );
    }
    res.json({ success: true, ...result });
  },
);

export const generateEmailDraft = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    if (!req.session) {
      throw new ApiError(401, "Unauthorized");
    }
    const { purpose, tone } = req.body;
    const lead = await resolveLead(req);
    const result = await generateEmail({
      lead,
      purpose,
      tone,
      sender: { name: req.session.name, company: req.session.company },
    });
    res.json({ success: true, ...result });
  },
);

export const salesInsight = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    if (!req.session) {
      throw new ApiError(401, "Unauthorized");
    }

    let stats = req.body.stats;

    if (!stats) {
      const leads = await Lead.find({ owner: req.session.id });
      stats = buildPipelineStats(leads);
    }
    const result = await generateSalesInsight(stats);

    res.status(201).json({ ...result, success: true });
  },
);

const buildPipelineStats = (leads: any) => {
  const byStage: any = {};
  let totalValue = 0;
  for (const l of leads) {
    byStage[l.status] = byStage[l.status] || {
      count: 0,
      value: 0,
    };
    byStage[l.status].count += 1;
    byStage[l.status].value += l.value || 0;
    totalValue += l.value || 0;
  }
  const won = byStage.Won?.count || 0;
  const lost = byStage.Lost?.count || 0;
  const closed = won + lost;

  return {
    totalLeads: leads.length,
    totalPipelineValue: totalValue,
    winRate: closed ? Math.round((won / closed) * 100) : 0,
    stages: byStage,
  };
};

export const AiHealth = (req: Request, res: Response) => {
  if (!isAIConfigured) {
    res.status(500).json({
      success: false,
      message: "AI Agent or Model is not configured",
      service: "AI",
      timestamp: new Date().toISOString(),
    });
    return;
  }

  res.status(200).json({
    success: true,
    message: "AI service is running successfully",
    service: "AI",
    timestamp: new Date().toISOString(),
  });
};
