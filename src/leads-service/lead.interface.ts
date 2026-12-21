import { Types } from "mongoose";
import { LEAD_PRIORITIES, LEAD_SOURCE, LEAD_STATUSES } from "./lead.enum";

export interface ILead {
  owner: Types.ObjectId;
  name: string;
  email: string;
  phone: string;
  company: string;

  status: LEAD_STATUSES;
  priority: LEAD_PRIORITIES;
  source: LEAD_SOURCE;

  notes: string;
  tags: string[];
  order: number;

  createdAt?: Date;
  updatedAt?: Date;
}
