
import { z } from "zod";

export const formSchema = z.object({
  resort: z.string({
    required_error: "Please select a resort",
  }),
  price: z.string(),
  date: z.date({
    required_error: "Please select a date",
  }),
  checkOut: z.date({
    required_error: "Please select a checkout date",
  }),
  fullName: z.string().min(2, {
    message: "Name must be at least 2 characters",
  }),
  phone: z.string().min(10, {
    message: "Phone number must be at least 10 digits",
  }),
  email: z.string().email({ message: "Please enter a valid email" }).optional().or(z.literal("")),
  guests: z.string().default("2"),
});

export type FormValues = z.infer<typeof formSchema>;

export const resorts = [
  { name: "Constance Ephelia Mahe", price: "15000" },
  { name: "Kempinski Seychelles", price: "17500" },
  { name: "Hilton Seychelles Northolme", price: "18000" }
];

export const resortsAr = [
  { name: "كونستانس إيفليا ماهي", price: "15000" },
  { name: "كيمبينسكي سيشيل", price: "17500" },
  { name: "هيلتون سيشيل نورثولم", price: "18000" }
];
