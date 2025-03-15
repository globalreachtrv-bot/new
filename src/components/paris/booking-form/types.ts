
import { z } from "zod";

export const formSchema = z.object({
  hotel: z.string({
    required_error: "Please select a hotel",
  }),
  price: z.string(),
  date: z.date({
    required_error: "Please select a date",
  }),
  checkOut: z.date({
    required_error: "Please select a date",
  }),
  fullName: z.string().min(2, {
    message: "Name must be at least 2 characters",
  }),
  email: z.string().email({
    message: "Please enter a valid email",
  }),
  phone: z.string().min(10, {
    message: "Phone number must be at least 10 digits",
  }),
  guests: z.string().min(1, {
    message: "Please enter number of guests",
  }),
});

export type FormValues = z.infer<typeof formSchema>;
