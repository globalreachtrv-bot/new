
import { z } from "zod";
import { packagesData, PackageItem } from "@/data/packages2/index";

// Form validation schema
export const formSchema = z.object({
  fullName: z.string().min(2, {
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
  date: z.date({
    required_error: "Please select a date.",
  }),
  guests: z.string().min(1, {
    message: "Please specify number of guests.",
  }),
  price: z.string().optional(),
  notes: z.string().optional(),
});

// Form values type
export type FormValues = z.infer<typeof formSchema>;

// Default form values
export const defaultValues: Partial<FormValues> = {
  fullName: "",
  email: "",
  phone: "",
  packageType: "",
  guests: "2",
  price: "",
  notes: "",
};

// Dynamically generate package options from packagesData
export const getPackageOptions = (isEnglish: boolean) => {
  return packagesData.map(pkg => ({
    name: pkg.title,
    price: pkg.price.replace(' ريال', '')
  }));
};
