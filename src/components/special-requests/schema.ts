
import { z } from "zod";

export const specialRequestSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  phone: z.string().min(10, { message: "Phone number must be at least 10 digits" }),
  destination: z.string().min(2, { message: "Please enter a destination" }),
  travelers: z.string().min(1, { message: "Please enter number of travelers" }),
  budget: z.string(),
  notes: z.string().optional(),
});

export type SpecialRequestFormData = z.infer<typeof specialRequestSchema>;
