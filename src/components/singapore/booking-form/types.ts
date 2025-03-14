
import { z } from "zod";

export const packages = [
  { name: "5 Days Package", price: "3,000" },
  { name: "6 Days Package", price: "4,500" },
  { name: "8 Days Package", price: "5,600" },
];

export const packagesAr = [
  { name: "باكج 5 أيام", price: "3,000" },
  { name: "باكج 6 أيام", price: "4,500" },
  { name: "باكج 8 أيام", price: "5,600" },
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
