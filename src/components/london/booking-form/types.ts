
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
    price: "7963"
  },
  {
    name: "The Cumberland London",
    price: "7963"
  },
  {
    name: "DoubleTree by Hilton London Marble Arch",
    price: "6817"
  },
  {
    name: "The Mandeville Hotel",
    price: "7518"
  },
  {
    name: "Radisson Blu Edwardian Bond Street, London",
    price: "6813"
  },
  {
    name: "The Franklin London - Starhotels Collezione",
    price: "8612"
  },
  {
    name: "The Gore London - Starhotels Collezione",
    price: "6697"
  },
  {
    name: "Sanderson London",
    price: "8837"
  },
  {
    name: "The Clermont London, Victoria",
    price: "6981"
  },
  {
    name: "Crowne Plaza London Kensington",
    price: "5047"
  },
  {
    name: "Regency London The Churchill",
    price: "16095"
  },
  {
    name: "Millennium London Knightsbridge",
    price: "8507"
  }
];

export const hotelsAr = [
  {
    name: "فندق رويال جاردن",
    price: "7963"
  },
  {
    name: "فندق كمبرلاند لندن",
    price: "7963"
  },
  {
    name: "دبلتري باي هيلتون لندن ماربل آرتش",
    price: "6817"
  },
  {
    name: "فندق ذا ماندفيل أوتيل",
    price: "7518"
  },
  {
    name: "فندق راديسون بلو إدوارديان بوند ستريت، لندن",
    price: "6813"
  },
  {
    name: "فندق فرانكلين لندن - ستارهوتيلز كوليزيوني",
    price: "8612"
  },
  {
    name: "فندق ذا غور لندن – ستارهوتيلز كوليزيوني",
    price: "6697"
  },
  {
    name: "فندق ساندرسون لندن",
    price: "8837"
  },
  {
    name: "فندق ذا كليرمونت لندن، فيكتوريا",
    price: "6981"
  },
  {
    name: "كراون بلازا لندن كنسينغتون",
    price: "5047"
  },
  {
    name: "فندق ريجنسي لندن ذا تشرشل",
    price: "16095"
  },
  {
    name: "فندق ميلينيوم لندن نايتسبريدج",
    price: "8507"
  }
];
