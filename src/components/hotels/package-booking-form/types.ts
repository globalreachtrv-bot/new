
import { z } from "zod";
import { hotelsContent } from "@/data/hotelsContent";

export const formSchema = z.object({
  hotel: z.string({
    required_error: "Please select a package",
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

// Extract package data from hotelsContent
export const getPackages = (isEnglish: boolean) => {
  const lang = isEnglish ? 'en' : 'ar';
  return hotelsContent[lang].deals.map(deal => ({
    name: deal.title,
    price: deal.price.replace('Starting from ', '').replace('ابتداء من ', '')
  }));
};
