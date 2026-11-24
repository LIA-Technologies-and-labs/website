import { z } from "zod";

export const serviceOptions = [
  "Web design & development",
  "AI & automation",
  "Custom software",
  "Accessibility & optimization",
  "Data & analytics",
  "Cloud & infrastructure",
  "Not sure yet",
] as const;

const optional = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v ? v : undefined));

export const inquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email").max(200),
  company: optional(160),
  service: z.enum(serviceOptions, { message: "Please choose a service" }),
  budget: optional(60),
  timeline: optional(60),
  description: z.string().trim().min(20, "Tell us a little more, at least 20 characters").max(5000),
  // Honeypot: real people never see or fill this field.
  website: z.string().max(0, "Spam detected").optional(),
});

export type InquiryInput = z.input<typeof inquirySchema>;
