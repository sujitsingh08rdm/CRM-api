// An enum (Enumeration) in TypeScript is a way to define a set of predefined, named constants.
// use cases suppose in my application of CRM i want to define LEAD_STATUSES. but if do it with normal constant like LEAD_STATUSES = "pending", it will be string can be assgined any other value, however we can restrict it with enum . It helps with type safety. resuablity and maintainablity.

export enum LEAD_STATUSES {
  NEW = "New",
  QUALIFIED = "Qualified",
  PROPOSAL = "Proposal",
  WON = "Won",
  LOST = "Lost",
}

export enum LEAD_PRIORITIES {
  LOW = "Low",
  MEDIUM = "Medium",
  HIGH = "High",
}

export enum LEAD_SOURCE {
  WEBSITE = "Website",
  REFERRAL = "Referral",
  COLD_OUTREACH = "Cold Outreach",
  SOCIAL = "Social",
  EVENT = "Event",
  OTHER = "Other",
}
