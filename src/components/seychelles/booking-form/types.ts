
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
    name: "Four Seasons Resort Seychelles",
    price: "15000"
  },
  {
    name: "Six Senses Zil Pasyon",
    price: "17500"
  },
  {
    name: "Banyan Tree Seychelles",
    price: "18000"
  }
];

export const resortsAr = [
  {
    name: "فور سيزونز ريزورت سيشل",
    price: "15000"
  },
  {
    name: "سيكس سينسز زيل باسيون",
    price: "17500"
  },
  {
    name: "بانيان تري سيشل",
    price: "18000"
  }
];
