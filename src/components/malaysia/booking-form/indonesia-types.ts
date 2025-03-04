
import { z } from "zod";

export const formSchema = z.object({
  packageType: z.string({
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

export const packages = [
  {
    name: "Bali Romantic Escape",
    price: "8950"
  },
  {
    name: "Java Cultural Tour",
    price: "9575"
  },
  {
    name: "Bali & Lombok Adventure",
    price: "12385"
  }
];

export const packagesAr = [
  {
    name: "رحلة بالي الرومانسية",
    price: "8950"
  },
  {
    name: "جولة ثقافية في جاوة",
    price: "9575"
  },
  {
    name: "مغامرة بالي ولومبوك",
    price: "12385"
  }
];
