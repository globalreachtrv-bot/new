
import { z } from "zod";

export const formSchema = z.object({
  hotel: z.string({
    required_error: "Please select a hotel",
  }),
  price: z.string(),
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

export const hotels = [
  {
    name: "Savoy Hotel Moscow",
    price: "4386"
  },
  {
    name: "Baltschug Kempinski Moscow",
    price: "6035"
  },
  {
    name: "Continental Hotel Moscow",
    price: "5818"
  },
  {
    name: "Marriott Royal Aurora Moscow",
    price: "8252"
  },
  {
    name: "Hyatt Regency Moscow Petrovsky Park",
    price: "7159"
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
    name: "Penta Hotel Moscow, Arbat",
    price: "3210"
  },
  {
    name: "Boutique Hotel Arbat",
    price: "3511"
  },
  {
    name: "Hotel Prosko Moscow",
    price: "3264"
  },
  {
    name: "Hotel Mercure Arbat Moskva",
    price: "4737"
  },
  {
    name: "Intermark Residence Hotel & Resort",
    price: "6359"
  }
];

export const hotelsAr = [
  {
    name: "فندق سافوي",
    price: "4386"
  },
  {
    name: "فندق بالتشوغ كيمبينسكي موسكو",
    price: "6035"
  },
  {
    name: "فندق كونتيننتال",
    price: "5818"
  },
  {
    name: "فندق ماريوت رويال أورورا موسكو",
    price: "8252"
  },
  {
    name: "حياة ريجنسي موسكو بتروفسكي بارك",
    price: "7159"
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
    name: "فندق بنتا موسكو، أربات",
    price: "3210"
  },
  {
    name: "فندق بوتيك أربات",
    price: "3511"
  },
  {
    name: "فندق بروسكو موسكو",
    price: "3264"
  },
  {
    name: "فندق ميركيور أربات موسكفا",
    price: "4737"
  },
  {
    name: "فندق ومنتجع إنترمارك ريزيدنس",
    price: "6359"
  }
];
