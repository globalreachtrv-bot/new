
import { z } from "zod";
import { hotelsContent } from "@/data/hotelsContent";

export const formSchema = z.object({
  hotel: z.string({
    required_error: "Please select a package",
  }),
  price: z.string(),
  days: z.number().default(5),
  date: z.date({
    required_error: "Please select a date",
  }),
  checkOut: z.date().optional(),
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
  return hotelsContent[lang].deals.map(deal => {
    // Extract days from the description if available
    let days = 5; // Default value
    
    const description = deal.description;
    if (description) {
      // Try to match "X days" or "X أيام" pattern in the description
      const daysMatch = description.match(/(\d+)\s+(days|أيام)/i);
      if (daysMatch && daysMatch[1]) {
        days = parseInt(daysMatch[1], 10);
      }
    }
    
    return {
      name: deal.title,
      price: deal.price.replace('Starting from ', '').replace('ابتداء من ', '').replace(' SAR', '').replace(' ريال', ''),
      days: days
    };
  });
};
