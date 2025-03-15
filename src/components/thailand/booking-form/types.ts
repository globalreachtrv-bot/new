
import { z } from "zod";

export const formSchema = z.object({
  packageType: z.string().min(1, {
    message: "Please select a package type",
  }),
  fullName: z.string().min(3, {
    message: "Name must be at least 3 characters long",
  }),
  email: z.string().email({
    message: "Please enter a valid email address",
  }),
  phone: z.string().min(10, {
    message: "Phone number must be at least 10 digits",
  }),
  guests: z.string(),
  travelDate: z.string().optional(),
  price: z.string().optional(),
});

export type FormValues = z.infer<typeof formSchema>;

export const packageOptions = [
  { value: "bangkok-phuket", label: "Bangkok - Phuket" },
  { value: "roma-imperial", label: "Roma Imperial Palace" },
  { value: "florence-art", label: "Florence Art Hotel" },
  { value: "venice-canal", label: "Venice Canal Suites" },
  { value: "swiss-italian", label: "Swiss-Italian Getaway" },
];

export const packageOptionsAr = [
  // The "بانكوك - بوكيت" option has been removed
  { value: "roma-imperial", label: "برنامج 1" },
  { value: "florence-art", label: "برنامج 2" },
  { value: "venice-canal", label: "برنامج 3" },
  { value: "swiss-italian", label: "باكج 4" },
];

export interface BookingSectionProps {
  bookings: any[];
  isEnglish: boolean;
  onSubmit: (formData: any) => void;
  formLabels: {
    name: string;
    people: string;
    date: string;
    mobile: string;
    email: string;
    submit: string;
  };
}
