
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
  { name: "Westin Turtle Bay Resort & Spa", price: "6544" },
  { name: "InterContinental Mauritius Resort", price: "9294" },
  { name: "Veranda Pointe aux Biches", price: "5391" },
  { name: "C Diamond Boutique Hotel & Resort", price: "8399" },
  { name: "Heritage Le Telfair Golf & Wellness Resort", price: "9294" },
  { name: "Shangri-La Le Touessrok Resort & Spa", price: "9294" },
  { name: "Outrigger Mauritius Beach Resort", price: "5835" },
];

export const resortsAr = [
  { name: "منتجع وسبا ويستين تورتل باي", price: "6544" },
  { name: "منتجع إنتركونتيننتال موريشيوس", price: "9294" },
  { name: "فيراندا بوينت أوكس بيشيز", price: "5391" },
  { name: "فندق ومنتجع سي دايموند بوتيك", price: "8399" },
  { name: "منتجع هيريتاج لو تلفير للجولف والعافية", price: "9294" },
  { name: "منتجع وسبا شانغريلا لو توسروك", price: "9294" },
  { name: "منتجع أوتريجر موريشيوس الشاطئي", price: "5835" },
];
