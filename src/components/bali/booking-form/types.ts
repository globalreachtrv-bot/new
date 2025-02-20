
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
    name: "Four Seasons Resort Bali at Jimbaran Bay",
    price: "5000"
  },
  {
    name: "The Ritz-Carlton Bali, Nusa Dua",
    price: "7560"
  },
  {
    name: "Mandapa, a Ritz-Carlton Reserve",
    price: "8000"
  },
  {
    name: "Amankila Luxury Resort",
    price: "9000"
  }
];

export const resortsAr = [
  {
    name: "فور سيزونز ريزورت بالي في خليج جيمباران",
    price: "5000"
  },
  {
    name: "ريتز كارلتون بالي، نوسا دوا",
    price: "7560"
  },
  {
    name: "ماندابا، ريتز كارلتون ريزيرف",
    price: "8000"
  },
  {
    name: "أمانكيلا المنتجع الفاخر",
    price: "9000"
  }
];
