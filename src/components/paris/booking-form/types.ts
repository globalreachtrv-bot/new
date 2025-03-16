
import { z } from "zod";

export const formSchema = z.object({
  hotel: z.string().min(1, {
    message: "Please select a hotel",
  }),
  date: z.date({
    required_error: "Please select a check-in date",
  }),
  checkOut: z.date({
    required_error: "Please select a check-out date",
  }),
  fullName: z.string().min(2, {
    message: "Name must be at least 2 characters",
  }),
  email: z.string().email({
    message: "Please enter a valid email address",
  }),
  phone: z.string().min(8, {
    message: "Phone number must be at least 8 digits",
  }),
  guests: z.string().min(1, {
    message: "Please select number of guests",
  }),
  price: z.string(),
});

export type FormValues = z.infer<typeof formSchema>;
