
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
    name: "Marriott Royal Aurora Moscow",
    price: "3200"
  },
  {
    name: "Ritz-Carlton Moscow",
    price: "10200"
  },
  {
    name: "Four Seasons Hotel Moscow",
    price: "12300"
  },
  {
    name: "Lotte Hotel Moscow",
    price: "8600"
  },
  {
    name: "National Hotel Moscow",
    price: "5685"
  },
  {
    name: "Crowne Plaza Moscow",
    price: "4562"
  },
  {
    name: "Novotel Moscow Centre",
    price: "2562"
  },
  {
    name: "Holiday Inn Moscow",
    price: "3200"
  }
];

export const hotelsAr = [
  {
    name: "فندق ماريوت رويال أورورا موسكو",
    price: "3200"
  },
  {
    name: "ريتز كارلتون موسكو",
    price: "10200"
  },
  {
    name: "فندق فور سيزونز موسكو",
    price: "12300"
  },
  {
    name: "فندق لوت موسكو",
    price: "8600"
  },
  {
    name: "فندق ناشيونال موسكو",
    price: "5685"
  },
  {
    name: "كراون بلازا موسكو",
    price: "4562"
  },
  {
    name: "نوفوتيل موسكو سنتر",
    price: "2562"
  },
  {
    name: "هوليداي إن موسكو",
    price: "3200"
  }
];
