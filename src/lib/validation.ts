import { z } from "zod";

export const inquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name is too long."),
  phone: z
    .string()
    .trim()
    .transform((val) => val.replace(/[\s\-()]/g, ""))
    .refine(
      (val) => /^(\+91)?[6-9]\d{9}$/.test(val),
      "Please enter a valid 10-digit Indian mobile number."
    ),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  connectionType: z.enum(["home", "business"]).default("home"),
  serviceType: z
    .string()
    .trim()
    .min(1, "Please select a service.")
    .max(80)
    .default("broadband"),
  planSlug: z.string().trim().max(60).optional().or(z.literal("")),
  tenure: z.enum(["30", "90", "180", "365", ""]).optional().default("30"),
  area: z
    .string()
    .trim()
    .min(2, "Please enter your town or locality.")
    .max(100),
  address: z
    .string()
    .trim()
    .min(5, "Please enter your street / landmark address.")
    .max(300),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
  website: z.string().max(200).optional().or(z.literal("")),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
