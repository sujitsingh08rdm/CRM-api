import Router from "express";
import { authMiddleware } from "../middleware/global.middleware";
import {
  deleteContact,
  createContact,
  getContact,
  getContacts,
  updateContact,
} from "./contact.controller";

const ContactRouter = Router();

ContactRouter.post("/", authMiddleware, createContact);
ContactRouter.get("/", authMiddleware, getContacts);
ContactRouter.get("/:contactId", authMiddleware, getContact);
ContactRouter.put("/:contactId", authMiddleware, updateContact);
ContactRouter.delete("/:contactId", authMiddleware, deleteContact);

export default ContactRouter;
