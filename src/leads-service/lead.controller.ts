import { Request, Response } from "express";
import { SessionRequest } from "../auth-service/auth.interface";
import asyncHandler from "../utils/async-handler";
import { ApiError } from "../utils/api-error";
import * as leadService from "./lead.service";

export const getLeads = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    const { status, priority, source, search } = req.query;
    if (!req.session) {
      throw new ApiError(401, "Unauthorized");
    }
    const filter: any = { owner: req.session.id };
    if (typeof status === "string") {
      filter.status = status;
    }
    if (priority) {
      filter.priority = priority;
    }
    if (source) {
      filter.source = source;
    }
    if (search) {
      const rx = new RegExp(search as string, "i");
      filter.$or = [{ name: rx }, { email: rx }, { company: rx }]; //teeno mai se ek
    }
    const result = await leadService.getLeads(filter);

    res.status(201).json({ ...result, success: true });
  },
);

export const getLeadById = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    if (!req.session) {
      throw new ApiError(401, "Unauthorized");
    }
    const { leadId } = req.params;
    const result = await leadService.getLeadById(
      leadId as string,
      req.session.id as string,
    );

    res.status(201).json({ ...result, success: true });
  },
);

export const createLead = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    if (!req.session) {
      throw new ApiError(401, "Unauthorized");
    }
    const result = await leadService.createLead(
      req.body,
      req.session.id as string,
    );
    res.status(201).json({ ...result, success: true });
  },
);

export const updateLead = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    if (!req.session) {
      throw new ApiError(401, "Unauthorized");
    }
    let { owner, ...updates } = req.body;
    owner = req.session.id;
    const { leadId } = req.params;
    const result = await leadService.updateLead(
      leadId as string,
      owner,
      updates,
    );
    res.status(201).json({ ...result, success: true });
  },
);

export const deleteLead = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    if (!req.session) {
      throw new ApiError(401, "Unauthorized");
    }

    const { leadId } = req.params;
    const result = await leadService.deleteLead(
      leadId as string,
      req.session.id as string,
    );
    res.status(201).json({ ...result, success: true });
  },
);

export const reorderLead = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    if (!req.session) {
      throw new ApiError(401, "Unauthorized");
    }
    const { updates } = req.body;
    const result = await leadService.reorderLead(
      req.session.id as string,
      updates,
    );
    res.status(201).json({ ...result, success: true });
  },
);

export const leadHealth = (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Lead service is running successfully",
    service: "Lead",
    timestamp: new Date().toISOString(),
  });
};
