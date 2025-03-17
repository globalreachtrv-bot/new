
import { PackageItem } from "@/data/packages2/types";
import { z } from "zod";

export const formSchema = z.object({
  packageType: z.string().min(1, {
    message: "Please select a package type.",
  }),
  date: z.date({
    required_error: "Please select a date.",
  }),
  price: z.string().optional(),
  fullName: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  phone: z.string().min(10, {
    message: "Phone number must be at least 10 digits.",
  }),
  guests: z.string(),
});

export type FormValues = z.infer<typeof formSchema>;

export interface PackageOption {
  name: string;
  price: string;
}

export function getPackageOptions(isEnglish: boolean): PackageOption[] {
  return [
    {
      name: isEnglish ? "Thailand Package (7 Days)" : "باكج تايلاند (7 أيام)",
      price: "5800 ريال",
    },
    {
      name: isEnglish ? "Malaysia Package (7 Days)" : "باكج ماليزيا (7 أيام)",
      price: "6200 ريال",
    },
    {
      name: isEnglish ? "Indonesia Package (8 Days)" : "باكج إندونيسيا (8 أيام)",
      price: "7500 ريال",
    },
    {
      name: isEnglish ? "United States Package (15 Days)" : "باكج امريكا (15 يوم)",
      price: "13800 ريال",
    },
    {
      name: isEnglish ? "New York Package (8 Days)" : "باكج امريكا نيويورك (8 أيام)",
      price: "6200 ريال",
    },
  ];
}
