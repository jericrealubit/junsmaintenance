import { z } from "zod";

export const quoteFormSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  phone: z.string().min(8, "Please enter a valid phone number."),
  email: z.string().email("Please enter a valid email address."),
  suburb: z.string().min(2, "Please enter your suburb."),
  service: z.string().min(1, "Please select a service."),
  message: z.string().min(10, "Please add a few details about the job."),
});

export type QuoteFormValues = z.infer<typeof quoteFormSchema>;
