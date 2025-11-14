import { z } from "zod";

export const dealFormSchema = z.object({
  company_name: z.string().min(1, "Company name is required"),
  contact_name: z.string().min(1, "Contact name is required"),
  contact_email: z.string().email("Invalid email address"),
  industry: z.string().min(1, "Industry is required"),
  solution_type: z.string().min(1, "Solution type is required"),
  expertise: z.string().min(1, "Expertise is required"),
  Deal_type: z.string().min(1, "Deal type is required"),
  Deal_stage: z.string().min(1, "Deal stage is required"),
});
