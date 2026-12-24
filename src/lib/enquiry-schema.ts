import { z } from "zod";

export const serviceOptions = [
  "New website",
  "Website redesign",
  "E-commerce website",
  "Custom web application",
  "Professional business email",
  "Website and business email",
  "Other",
] as const;

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Please keep your name under 100 characters."),
  organisation: z.string().trim().max(150, "Please keep this under 150 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(255, "Please keep your email under 255 characters.")
    .email("Please enter a valid email address."),
  whatsapp: z
    .string()
    .trim()
    .max(25, "Please enter a shorter number.")
    .refine((v) => v === "" || /^\+?[0-9][0-9 ()-]{6,23}$/.test(v), {
      message: "Please enter a valid number, such as +256 700 000000.",
    }),
  country: z
    .string()
    .trim()
    .min(2, "Please enter your country.")
    .max(80, "Please keep this under 80 characters."),
  service: z
    .string()
    .refine((v) => (serviceOptions as readonly string[]).includes(v), {
      message: "Please choose the service you need.",
    }),
  budget: z.string().trim().max(80, "Please keep this under 80 characters."),
  description: z
    .string()
    .trim()
    .min(20, "Please tell us a little more about your project (at least 20 characters).")
    .max(3000, "Please keep your description under 3,000 characters."),
  /** Hidden field that people leave empty. */
  website: z.string().max(200),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const emptyEnquiry: EnquiryInput = {
  fullName: "",
  organisation: "",
  email: "",
  whatsapp: "",
  country: "",
  service: "",
  budget: "",
  description: "",
  website: "",
};
