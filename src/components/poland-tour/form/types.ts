
import { z } from "zod";

export const formSchema = z.object({
  name: z.string().min(3, { message: "Name must be at least 3 characters" }),
  people: z.string().min(1, { message: "Number of people is required" }),
  date: z.date({
    required_error: "Date is required",
  }),
  mobile: z.string().min(10, { message: "Mobile number must be at least 10 digits" }),
  email: z.string().email({ message: "Please enter a valid email" }).optional().or(z.literal("")),
});

export type FormValues = z.infer<typeof formSchema>;
