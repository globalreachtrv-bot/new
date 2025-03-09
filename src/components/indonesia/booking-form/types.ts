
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
    name: "Jakarta - Bali - Punchak (Internal Flights Included)",
    price: "7915"
  },
  {
    name: "Phuket - Krabi - Bangkok",
    price: "10862"
  }
];

export const packagesAr = [
  {
    name: "جاكرتا - بالي - بونشاك (شامل الطيران الداخلي)",
    price: "7915"
  },
  {
    name: " بونشاك - باندونغ - جاكرتا",
    price: "5950"
  }
];
