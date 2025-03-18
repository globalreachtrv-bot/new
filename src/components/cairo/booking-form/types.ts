
import { z } from "zod";

export const formSchema = z.object({
  hotel: z.string({
    required_error: "Please select a hotel",
  }),
  price: z.string(),
  date: z.date({
    required_error: "Please select a check-in date",
  }),
  checkOut: z.date({
    required_error: "Please select a check-out date",
  }),
  fullName: z.string().min(2, {
    message: "Name must be at least 2 characters",
  }),
  guests: z.string().min(1, {
    message: "Please enter number of guests",
  }),
  phone: z.string().min(9, {
    message: "Phone number must be at least 9 digits",
  }),
  email: z.string().email({ 
    message: "Please enter a valid email address"
  }),
});

export type FormValues = z.infer<typeof formSchema>;

export const hotelOptions = [
  {
    name: "Four Seasons Hotel Cairo",
    price: "1,890"
  },
  {
    name: "Fairmont Nile City",
    price: "1,450"
  },
  {
    name: "The Nile Ritz-Carlton",
    price: "1,720"
  },
  {
    name: "Marriott Mena House",
    price: "1,350"
  },
  {
    name: "Cairo Marriott Hotel",
    price: "1,250"
  }
];

export const hotelOptionsAr = [
  {
    name: "فندق فورسيزونز القاهرة",
    price: "1,890"
  },
  {
    name: "فيرمونت نايل سيتي",
    price: "1,450"
  },
  {
    name: "نايل ريتز كارلتون",
    price: "1,720"
  },
  {
    name: "ماريوت مينا هاوس",
    price: "1,350"
  },
  {
    name: "فندق ماريوت القاهرة",
    price: "1,250"
  }
];
