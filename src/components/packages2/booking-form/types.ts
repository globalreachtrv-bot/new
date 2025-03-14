
import { z } from "zod";
import { packagesData } from "@/data/packages2Content";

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

// Process packagesData to create options for the form
export const getPackageOptions = (isEnglish: boolean) => {
  return packagesData.map(pkg => ({
    name: pkg.title,
    price: pkg.price.replace(' ريال', '')
  }));
};
