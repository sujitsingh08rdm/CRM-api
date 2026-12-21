import { Lead } from "./lead.model";

export const getLeads = async (filter: any) => {
  const leads = await Lead.find(filter).sort({ order: 1, createdAt: -1 });
  return { leads, message: "Leads Fetched Succesfully" };
};

export const getLeadById = async (leadId: string, userId: string) => {
  const lead = await Lead.findOne({ _id: leadId, owner: userId });
  return { lead, message: "Lead Fetched Succesfully" };
};

export const createLead = async (payload: any, userId: string) => {
  const lead = await Lead.create({ ...payload, owner: userId });
  return { lead, message: "Lead Created Successfully.." };
};

export const updateLead = async (
  leadId: string,
  userId: string,
  payload: any,
) => {
  const lead = await Lead.findOneAndUpdate(
    { _id: leadId, owner: userId },
    payload,
    { new: true, runValidators: true },
  );
  return { lead, message: "Lead Updated Succesfully" };
};

export const deleteLead = async (leadId: string, userId: string) => {
  const lead = await Lead.findOneAndDelete({ _id: leadId, owner: userId });
  return { message: "Lead Delete Successfully", lead };
};

export const reorderLead = async (userId: string, updates: any) => {
  await Promise.all(
    updates.map((update: any) =>
      Lead.updateOne(
        { _id: update.id, owner: userId },
        { $set: { status: update.status, order: update.order } },
      ),
    ),
  );
  return { message: "Leads Pipelines Updated" };
};
