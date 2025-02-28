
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
    name: "The Westin Turtle Bay Resort & Spa, Mauritius",
    price: "13000"
  },
  {
    name: "InterContinental Mauritius Resort",
    price: "12000"
  },
  {
    name: "Veranda Pointe aux Biches, Mauritius",
    price: "19200"
  }
];

export const resortsAr = [
  {
    name: "منتجع وسبا ويستين تورتل باي، موريشيوس",
    price: "13000"
  },
  {
    name: "منتجع إنتركونتيننتال موريشيوس",
    price: "12000"
  },
  {
    name: "فيراندا بوينت أوكس بيشيز، موريشيوس",
    price: "19200"
  }
];
