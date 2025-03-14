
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
    name: "5 Days Package",
    price: "800"
  },
  {
    name: "6 Days Package",
    price: "1200"
  },
  {
    name: "8 Days Package",
    price: "1500"
  }
];

export const packagesAr = [
  {
    name: "باكج 5 أيام",
    price: "800"
  },
  {
    name: "باكج 6 أيام",
    price: "1200"
  },
  {
    name: "باكج 8 أيام",
    price: "1500"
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
