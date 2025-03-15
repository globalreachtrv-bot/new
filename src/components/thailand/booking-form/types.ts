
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
];

export const packageOptionsAr = [
  // The "بانكوك - بوكيت" option has been removed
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
  selectedHotel?: any;
}
