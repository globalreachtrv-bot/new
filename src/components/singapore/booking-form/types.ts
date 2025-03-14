
import { z } from "zod";

export const packages = [
  { name: "5 Days Package", price: "800" },
  { name: "6 Days Package", price: "1,200" },
  { name: "8 Days Package", price: "1,500" },
];

export const packagesAr = [
  { name: "باكج 5 أيام", price: "800" },
  { name: "باكج 6 أيام", price: "1,200" },
  { name: "باكج 8 أيام", price: "1,500" },
];

export interface FormValues {
  packageType: string;
  price: string;
  date: Date;
  fullName: string;
  email: string;
  phone: string;
  guests: string;
}

export const formSchema = z.object({
  packageType: z.string().min(1, { message: "Please select a package" }),
  price: z.string(),
  date: z.date(),
  fullName: z.string().min(2, { message: "Name is required" }),
  email: z.string().email({ message: "Invalid email address" }),
  phone: z.string().min(7, { message: "Valid phone number is required" }),
  guests: z.string(),
});
