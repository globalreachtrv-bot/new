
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
    name: "The Royal Garden Hotel",
    price: "4500"
  },
  {
    name: "The Cumberland London",
    price: "3900"
  },
  {
    name: "Shangri-La The Shard",
    price: "5600"
  },
  {
    name: "Mandarin Oriental Hyde Park",
    price: "5900"
  }
];

export const hotelsAr = [
  {
    name: "فندق رويال جاردن",
    price: "4500"
  },
  {
    name: "فندق كمبرلاند لندن",
    price: "3900"
  },
  {
    name: "شانغريلا ذا شارد",
    price: "5600"
  },
  {
    name: "ماندارين أورينتال هايد بارك",
    price: "5900"
  }
];
