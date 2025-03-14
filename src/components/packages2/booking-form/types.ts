
import { z } from "zod";

// Form validation schema
export const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email.",
  }),
  phone: z.string().min(9, {
    message: "Phone number must be at least 9 digits.",
  }),
  packageType: z.string().min(1, {
    message: "Please select a package.",
  }),
  startDate: z.date({
    required_error: "Please select a start date.",
  }),
  adults: z.number().min(1, {
    message: "At least 1 adult is required.",
  }).max(10, {
    message: "Maximum 10 adults allowed.",
  }),
  children: z.number().min(0).max(10, {
    message: "Maximum 10 children allowed.",
  }),
  price: z.string().optional(),
  notes: z.string().optional(),
});

// Form values type
export type FormValues = z.infer<typeof formSchema>;

// Default form values
export const defaultValues: Partial<FormValues> = {
  name: "",
  email: "",
  phone: "",
  packageType: "",
  adults: 2,
  children: 0,
  price: "",
  notes: "",
};

// Package options for the select dropdown
export const getPackageOptions = (isEnglish: boolean) => [
  { name: "باكج تركيا (طرابزون)", price: "7300" },
  { name: "باكج تركيا (إسطنبول - بورصة)", price: "8800" },
  { name: "باكج البوسنة والهرسك", price: "6500" },
  { name: "باكج أذربيجان", price: "5600" },
  { name: "باكج جورجيا الشاملة", price: "5800" },
  { name: "باكج جورجيا القصيرة", price: "3500" },
  { name: "باكج أرمينيا", price: "6000" },
  { name: "باكج صربيا", price: "5050" },
  { name: "باكج البانيا", price: "7459" },
  { name: "باكج الصين", price: "11640" },
  { name: "باكج قيرغيزستان", price: "5750" },
  { name: "باكج تونس", price: "7600" },
  { name: "باكج المغرب", price: "8900" },
  { name: "باكج الجزائر", price: "6800" },
  { name: "باكج اليونان", price: "8753" },
];
