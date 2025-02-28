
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
    name: "Hilton Bali Resort",
    price: "5614"
  },
  {
    name: "Inaya Putri Bali Resort",
    price: "7560"
  },
  {
    name: "The Westin Nusa Dua Bali Resort",
    price: "7293"
  },
  {
    name: "The Seminyak Beach Resort & Spa",
    price: "10257"
  },
  {
    name: "Dwaraka Royal Villas",
    price: "11725"
  },
  {
    name: "Kajane Mua",
    price: "8500"
  },
  {
    name: "Dwaraka Royal Villas (Premium)",
    price: "9000"
  },
  {
    name: "Maya Ubud Resort & Spa",
    price: "9500"
  }
];

export const resortsAr = [
  {
    name: "منتجع هيلتون بالي",
    price: "5614"
  },
  {
    name: "منتجع إنايا بوتري بالي",
    price: "7560"
  },
  {
    name: "منتجع ذا ويستن نوسا دوا بالي",
    price: "7293"
  },
  {
    name: "منتجع وسبا ذا سيمينياك بيتش",
    price: "10257"
  },
  {
    name: "دواراكا الفيلات الملكية",
    price: "11725"
  },
  {
    name: "كاجاني موا",
    price: "8500"
  },
  {
    name: "دواراكا الفيلات الملكية (بريميوم)",
    price: "9000"
  },
  {
    name: "منتجع وسبا مايا أوبود",
    price: "9500"
  }
];
