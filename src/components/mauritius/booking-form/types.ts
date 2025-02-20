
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
    name: "Four Seasons Resort Mauritius at Anahita",
    price: "13000"
  },
  {
    name: "One&Only Le Saint Géran",
    price: "12000"
  },
  {
    name: "The St. Regis Mauritius Resort",
    price: "19200"
  }
];

export const resortsAr = [
  {
    name: "فور سيزونز ريزورت موريشيوس في أناهيتا",
    price: "13000"
  },
  {
    name: "ون آند أونلي لو سان جيران",
    price: "12000"
  },
  {
    name: "سانت ريجيس موريشيوس ريزورت",
    price: "19200"
  }
];
