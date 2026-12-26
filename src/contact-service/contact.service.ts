import { ApiError } from "../utils/api-error";
import { Contact } from "./contact.model";

export const createContact = async (ownerId: string, payload: any) => {
  payload.owner = ownerId;
  const data = await Contact.create(payload);
  return { data, message: "Contact created Successfully" };
};

export const getContact = async (contactId: string, ownerId: string) => {
  const data = await Contact.findOne({ _id: contactId, owner: ownerId });
  if (!data) {
    throw new ApiError(404, "Contact Not Found");
  }
  return { data, message: "Contact fetched by Id Successfully" };
};

export const getContacts = async (filters: any) => {
  const data = await Contact.find(filters).sort({ favorite: -1, name: 1 });
  const count = data.length;
  return {
    data,
    totalContacts: count,
    message: "Contacts fetched successfully",
  };
};

export const updateContact = async (
  contactId: string,
  ownerId: string,
  payload: any,
) => {
  const data = await Contact.findOneAndUpdate(
    { _id: contactId, owner: ownerId },
    payload,
    { new: true, runValidators: true },
  );

  if (!data) {
    throw new ApiError(404, "No Contact Found");
  }

  return {
    data,
    message: "Contact updated successfully",
  };
};

export const deleteContact = async (contactId: string, ownerId: string) => {
  const data = await Contact.findOneAndDelete({
    _id: contactId,
    owner: ownerId,
  });

  if (!data) {
    throw new ApiError(404, "No Contact Found");
  }

  return {
    message: "Contact deleted successfully",
  };
};
