import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ApiError } from "../utils/api-error";

export const isAIConfigured = () => Boolean(process.env.GEMINI_API_KEY);

const chatModelGemini = new ChatGoogleGenerativeAI({
  model: process.env.GEMINI_MODEL!,
  apiKey: process.env.GEMINI_API_KEY!,
});

const generateJSON = async (prompt: any, schema: any) => {
  try {
    const structuredModel = chatModelGemini.withStructuredOutput(schema, {
      method: "json_schema",
    });
    const response = await structuredModel.invoke(prompt);
    return response;
  } catch (error: any) {
    console.error("GEMINI JSON ERROR", error?.message || error);
    throw new ApiError(502, "AI Request failed, Try after Sometime");
  }
};

export const generateLeadSummary = (lead: any) => {
  const prompt = `
    You are an expert B2B sales analyst for a CRM called AICRM.
    Analyse the following sales lead and produce a concise assessment.

    Lead Details : 
    - Name : ${lead.name || "N/A"}
    - Company : ${lead.company || "N/A"}
    - Email : ${lead.email || "N/A"}
    - Current pipeline stage : ${lead.stage || "New"}
    - Potential deal value : ${lead.value || 0}
    - Source : ${lead.source || "Unknown"}
    - Notes: ${lead.notes || "None"} 
    
    return JSON only.`;

  const schema = {
    type: "object",
    properties: {
      summary: {
        type: "string",
        description: "2-3 Sentences executive summary of the lead.",
      },
      riskScore: {
        type: "integer",
        description: "Risk of losing this deal. 0(safe) to 100(very high)",
      },
      suggestedPriority: {
        type: "string",
        enum: ["Low", "Medium", "High"],
      },
      nextBestAction: {
        type: "string",
        description: "One concrete recommanded next step",
      },
    },
    required: ["summary", "riskScore", "suggestedPriority", "nextBestAction"],
  };
  return generateJSON(prompt, schema);
};

export const generateEmail = ({ lead, purpose, tone, sender }: any) => {
  const prompt = `
    You are a senior sales rep writing on behalf of ${sender?.name || "our team"} ${sender?.company ? `at ${sender.company}` : ""}.
    Write a professional sale email.
    Purpose : ${purpose || "Follow-up"}
    Desired Tone : ${tone || "Friendly and professional"}

    Recipient (lead) details :
    - Name : ${lead?.name || "there"}
    - Company : ${lead?.company || "N/A"}
    - Pipeline Stage : ${lead?.status || "New"} 
    - Context / notes: ${lead?.notes || "None"}
    
    Return JSON only with a compelling subject line and a complete email body.
    Use line breaks(\n) in body. keep it under 180 words. Sign off as ${sender?.name || "The AICRM Team"} 
    `;

  const schema = {
    type: "object",
    properties: {
      subject: { type: "string" },
      body: { type: "string" },
    },
    required: ["subject", "body"],
  };

  return generateJSON(prompt, schema);
};

export const generateSalesInsight = (pipelineStats: any) => {
  const prompt = `
    You are an revenue-operations advisor. Given this snapshot of a sales pipeline, identify what is working, what is at risk and concrete actions to improve conversion.

    Pipeline snapshot (JSON) :
    ${JSON.stringify(pipelineStats, null, 2)}
    
    Return JSON only
    `;

  const schema = {
    type: "object",
    properties: {
      headline: {
        type: "string",
        description: "One sentence summary of pipeline health",
      },
      insights: {
        type: "array",
        description: "3-5 specific, data-driven observation",
        items: { type: "string" },
      },
      recommendations: {
        type: "array",
        description: "3-5 prioritized, actionable recommandations",
        items: { type: "string" },
      },
      healthScore: {
        type: "integer",
        description: "Overall pipeline health, 0-100",
      },
    },
    required: ["headline", "insights", "recommendations", "healthScore"],
  };

  return generateJSON(prompt, schema);
};
