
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
    name: "Royal Saint Michel Hotel",
    price: "4473"
  },
  {
    name: "Dame des Arts Hotel",
    price: "7229"
  },
  {
    name: "Elysee Secret Hotel",
    price: "5378"
  },
  {
    name: "NH Paris Champs-Élysées",
    price: "5119"
  }
];

export const hotelsAr = [
  {
    name: "فندق رويال سانت ميشيل",
    price: "4473"
  },
  {
    name: "فندق دام ديس آرتس",
    price: "7229"
  },
  {
    name: "فندق إيليزي سيكريت",
    price: "5378"
  },
  {
    name: "فندق إن إتش باريس شانز إليزيه",
    price: "5119"
  }
];
