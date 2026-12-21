import { z } from "zod";

const passwordSchema = z
  .string()
  .min(8, "Password must contain at least 8 characters");

export const signupDtoSchema = z
  .object({
    name: z.string().trim().min(2, "Name must contain at least 2 characters"),
    email: z.string().trim().email("Enter a valid email").toLowerCase(),
    company: z.string(),
    password: passwordSchema,
  })
  .strict();

export const loginDtoSchema = z
  .object({
    email: z.string().trim().email("Enter a valid email").toLowerCase(),
    password: z.string().min(1, "Password is required"),
  })
  .strict();

export type SignupDto = z.infer<typeof signupDtoSchema>;
export type LoginDto = z.infer<typeof loginDtoSchema>;
