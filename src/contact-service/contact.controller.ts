import { Request, Response } from "express";
import asyncHandler from "../utils/async-handler";
import { SessionRequest } from "../auth-service/auth.interface";
import { ApiError } from "../utils/api-error";
import * as contactService from "./contact.service";

export const createContact = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    if (!req.session) {
      throw new ApiError(401, "Unauthorized");
    }
    const payload = req.body;
    const result = await contactService.createContact(
      req.session.id as string,
      payload,
    );
    res.status(201).json({ ...result, success: true });
  },
);

export const getContact = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    if (!req.session) {
      throw new ApiError(401, "Unauthorized");
    }
    const { contactId } = req.params;
    const result = await contactService.getContact(
      contactId as string,
      req.session.id as string,
    );
    res.status(201).json({ ...result, success: true });
  },
);

export const getContacts = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    if (!req.session) {
      throw new ApiError(401, "Unauthorized");
    }
    const { search, tag } = req.query;
    const filter: any = { owner: req.session.id };

    if (tag) {
      filter.tags = tag;
    }

    if (search) {
      const rx = new RegExp(search as string, "i");
      filter.$or = [{ name: rx }, { email: rx }, { company: rx }];
    }

    const result = await contactService.getContacts(filter);
    res.status(201).json({ ...result, success: true });
  },
);

export const updateContact = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    if (!req.session) {
      throw new ApiError(401, "Unauthorized");
    }
    const { contactId } = req.params;
    const payload = req.body;

    const result = await contactService.updateContact(
      contactId as string,
      req.session.id as string,
      payload,
    );
    res.status(201).json({ ...result, success: true });
  },
);

export const deleteContact = asyncHandler(
  async (req: SessionRequest, res: Response) => {
    if (!req.session) {
      throw new ApiError(401, "Unauthorized");
    }
    const { contactId } = req.params;

    const result = await contactService.deleteContact(
      contactId as string,
      req.session.id as string,
    );
    res.status(201).json({ ...result, success: true });
  },
);
