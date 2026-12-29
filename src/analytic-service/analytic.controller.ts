import { Request, Response } from "express";
import asyncHandler from "../utils/async-handler";
import { SessionRequest } from "../auth-service/auth.interface";
import { ApiError } from "../utils/api-error";
import { Lead } from "../leads-service/lead.model";
import { Contact } from "../contact-service/contact.model";
import { Task } from "../task-service/task.model";
import { TASK_STATUS } from "../task-service/task.enum";
import { LEAD_STATUSES } from "../leads-service/lead.enum";

export const getOverview = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    if (!req.session) {
      throw new ApiError(401, "Unauthorized");
    }
    const owner = req.session.id;
    const [leads, contactCount, openTasks] = await Promise.all([
      Lead.find({ owner }),
      Contact.countDocuments({ owner }),
      Task.countDocuments({ owner, status: { $ne: TASK_STATUS.COMPLETED } }),
    ]);

    const stages = Object.values(LEAD_STATUSES);

    const byStage = Object.fromEntries(
      stages.map((stage) => [stage, { count: 0, value: 0 }]),
    );

    let totalValue = 0;
    let wonValue = 0;

    for (let lead of leads) {
      const bucket =
        byStage[lead.status] || (byStage[lead.status] = { count: 0, value: 0 });

      bucket.count += 1;
      bucket.value += lead.value || 0;
      totalValue += lead.value || 0;

      if (lead.status === "Won") {
        wonValue += lead.value || 0;
      }
    }

    const won = byStage.Won.count;
    const lost = byStage.Lost.count;
    const closed = won + lost;

    const conversionRate = closed ? Math.round((won / closed) * 100) : 0;
    const months = lastSixMonths();
    const trends = months.map(({ key, label }) => ({
      month: label,
      leads: 0,
      won: 0,
    }));
    const indexByKey = Object.fromEntries(months.map((m, i) => [m.key, i]));

    for (const lead of leads) {
      const date = new Date(lead.createdAt);
      const key = `${date.getFullYear()}-${date.getMonth()}`;
      const idx = indexByKey[key];

      if (idx !== undefined) {
        trends[idx].leads += 1;

        if (lead.status === "Won") {
          trends[idx].won += lead.value || 0;
        }
      }
    }

    const recentLeads = [...leads]
      .sort(
        (a, b) =>
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
      )
      .slice(0, 6)
      .map((lead) => ({
        id: lead._id,
        name: lead.name,
        company: lead.company,
        status: lead.status,
        value: lead.value,
        updatedAt: lead.updatedAt,
      }));

    res.json({
      success: true,
      stats: {
        revenueWon: wonValue,
        pipelineValue: totalValue,
        totalLeads: leads.length,
        totalContacts: contactCount,
        openTasks,
        conversionRate,
      },
      pipeline: stages.map((s) => ({
        stage: s,
        count: byStage[s].count,
        value: byStage[s].value,
      })),
      trends,
      recentLeads,
    });
  },
);

export const analyticHealth = (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Analytic service is running successfully",
    service: "Analytic",
    timestamp: new Date().toISOString(),
  });
};

const lastSixMonths = () => {
  const labels = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const now = new Date();
  const out = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    out.push({
      key: `${d.getFullYear()}-${d.getMonth()}`,
      label: labels[d.getMonth()],
    });
  }
  return out;
};
