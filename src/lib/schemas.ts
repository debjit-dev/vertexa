import { z } from "zod";

export const SERVICE_OPTIONS = [
  "Website Development",
  "Website Revamp & SEO",
  "Scalable Web Development",
  "Hosting Solutions",
  "Google Analytics & Traffic Monitoring",
  "Something else",
] as const;

export const BUDGET_OPTIONS = [
  "Under $2,000",
  "$2,000 – $5,000",
  "$5,000 – $15,000",
  "$15,000+",
] as const;

export const QUOTE_PROJECT_TYPES = [
  "Website Development",
  "Website Revamp & SEO",
  "Scalable Web Development",
  "Hosting Solutions",
  "Google Analytics & Traffic Monitoring",
  "Not sure yet",
] as const;

const phoneRegex = /^[+]?[\d\s()-]{7,20}$/;

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .refine((val) => val.length === 0 || phoneRegex.test(val), {
      message: "Enter a valid phone number.",
    }),
  service_interest: z.string().trim().min(1),
  subject: z.string().trim().min(3, "Add a short subject (min 3 characters)."),
  message: z.string().trim().min(10, "Tell us a bit more (min 10 characters)."),
  company_website: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const quoteFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter a valid email.")
    .email("Please enter a valid email."),
  company: z.string().trim().optional(),
  project_type: z.string().trim().min(1),
  budget: z.string().trim().min(1),
  message: z.string().trim().optional(),
  company_website: z.string().optional(),
});

export type QuoteFormValues = z.infer<typeof quoteFormSchema>;
