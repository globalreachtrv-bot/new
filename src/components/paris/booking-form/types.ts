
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
    name: "Warwick Paris Hotel",
    price: "4953"
  },
  {
    name: "Grand Hotel Champs-Élysées Paris",
    price: "4414"
  },
  {
    name: "Maison Albar Hotels Le Champs-Élysées",
    price: "5266"
  },
  {
    name: "Shangri-La Paris",
    price: "4500"
  }
];

export const hotelsAr = [
  {
    name: "فندق وارويك باريس",
    price: "4953"
  },
  {
    name: "جراند أوتيل شانز إليزيه باريس",
    price: "4414"
  },
  {
    name: "ميزون ألبار أوتيلز لو شانز إليزيه",
    price: "5266"
  },
  {
    name: "شانغريلا باريس",
    price: "4500"
  }
];
