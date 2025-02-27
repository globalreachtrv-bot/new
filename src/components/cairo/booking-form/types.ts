
import { z } from "zod";

export const formSchema = z.object({
  hotel: z.string({
    required_error: "Please select a hotel",
  }),
  price: z.string(),
  date: z.date({
    required_error: "Please select a date",
  }),
  fullName: z.string().min(2, {
    message: "Name must be at least 2 characters",
  }),
  guests: z.string().min(1, {
    message: "Please enter number of guests",
  }),
  phone: z.string().min(10, {
    message: "Phone number must be at least 10 digits",
  }),
  email: z.string().email({ message: "Please enter a valid email" }).optional().or(z.literal("")),
});

export type FormValues = z.infer<typeof formSchema>;

export const hotels = [
  {
    name: "Conrad Cairo Hotel",
    price: "4631"
  },
  {
    name: "Sofitel El Gezirah",
    price: "3800"
  },
  {
    name: "Cairo Marriott Hotel",
    price: "3560"
  },
  {
    name: "Fairmont Nile City",
    price: "4800"
  }
];

export const hotelsAr = [
  {
    name: "فندق كونراد القاهرة",
    price: "4631"
  },
  {
    name: "سوفيتيل الجزيرة",
    price: "3800"
  },
  {
    name: "فندق ماريوت القاهرة",
    price: "3560"
  },
  {
    name: "فيرمونت النيل",
    price: "4800"
  }
];
