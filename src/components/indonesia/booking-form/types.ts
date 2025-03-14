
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
    price: "9915"
  },
  {
    name: "Punchak - Bandung - Jakarta",
    price: "5950"
  },
  {
    name: "Bali Island Exclusive",
    price: "4950"
  },
  {
    name: "Java - Lombok Adventure",
    price: "4650"
  }
];

export const packagesAr = [
  {
    name: "جاكرتا - بالي - بونشاك (شامل الطيران الداخلي)",
    price: "9915"
  },
  {
    name: "بونشاك - باندونغ - جاكرتا",
    price: "5950"
  },
  {
    name: "حصريًا جزيرة بالي",
    price: "4950"
  },
  {
    name: "مغامرة جافا - لومبوك",
    price: "4650"
  },
  {
    name: "باكج سريلانكا",
    price: "4900"
  },
  {
    name: "باكج الهند",
    price: "5760"
  },
  {
    name: "باكج فيتنام",
    price: "6699"
  }
];
