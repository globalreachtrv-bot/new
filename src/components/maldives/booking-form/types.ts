
import { z } from "zod";

export const formSchema = z.object({
  resort: z.string({
    required_error: "Please select a resort",
  }),
  price: z.string(),
  date: z.date({
    required_error: "Please select a date",
  }),
  fullName: z.string().min(2, {
    message: "Name must be at least 2 characters",
  }),
  phone: z.string().min(10, {
    message: "Phone number must be at least 10 digits",
  }),
  email: z.string().email({ message: "Please enter a valid email" }).optional().or(z.literal("")),
});

export type FormValues = z.infer<typeof formSchema>;

export const resorts = [
  {
    name: "Nooe Maldives Resort",
    price: "18322"
  },
  {
    name: "Joy Island Resort",
    price: "20000"
  },
  {
    name: "Kandima Maldives Resort",
    price: "20375"
  },
  {
    name: "Madifushi Resort",
    price: "20525"
  }
];

export const resortsAr = [
  {
    name: "منتجع Nooe Maldives",
    price: "18322"
  },
  {
    name: "منتجع Joy Island",
    price: "20000"
  },
  {
    name: "منتجع Kandima Maldives",
    price: "20375"
  },
  {
    name: "منتجع Madifushi Resort",
    price: "20525"
  }
];
