
import { z } from "zod";

export const formSchema = z.object({
  packageType: z.string({
    required_error: "Please select a package",
  }),
  price: z.string(),
  date: z.date({
    required_error: "Please select a date",
  }),
  checkOut: z.date({
    required_error: "Please select a checkout date",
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
    name: "Kuala Lumpur City Break",
    price: "10580",
    days: 11
  },
  {
    name: "Langkawi Paradise",
    price: "10580",
    days: 11
  },
  {
    name: "Penang Heritage",
    price: "14860",
    days: 13
  }
];

export const packagesAr = [
  {
    name: "بكج شهر عسل 1",
    price: "10580",
    days: 11
  },
  {
    name: "باكج شهر عسل 2",
    price: "10580",
    days: 11
  },
  {
    name: "باكج VIP",
    price: "14860",
    days: 13
  },
  {
    name: "باكج سريلانكا",
    price: "4900",
    days: 7
  },
  {
    name: "باكج الهند",
    price: "5760",
    days: 10
  },
  {
    name: "باكج فيتنام",
    price: "6699",
    days: 10
  }
];
