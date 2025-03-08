
export interface FormValues {
  // London specific fields
  hotel?: string;
  price?: string;
  checkIn?: Date;
  checkOut?: Date;
  name?: string;
  email?: string;
  phone?: string;
  adults?: string;
  children?: string;
  
  // General fields used by other booking forms
  date?: Date;
  fullName?: string;
  guests?: string;
  resort?: string;
  packageType?: string;
}

// Add formSchema export so it can be imported by other components
import { z } from "zod";

export const formSchema = z.object({
  hotel: z.string().min(1, {
    message: "Please select a hotel"
  }).optional(),
  price: z.string().optional(),
  checkIn: z.date({
    required_error: "Check-in date is required"
  }).optional(),
  checkOut: z.date({
    required_error: "Check-out date is required"
  }).optional(),
  name: z.string().min(3, {
    message: "Name must be at least 3 characters"
  }).optional(),
  email: z.string().email({
    message: "Please enter a valid email"
  }).optional(),
  phone: z.string().min(10, {
    message: "Phone number must be at least 10 digits"
  }).optional(),
  adults: z.string().min(1, {
    message: "Please select number of adults"
  }).optional(),
  children: z.string().optional(),
  // Fields used by other booking forms
  date: z.date().optional(),
  fullName: z.string().min(2, { message: "Name must be at least 2 characters" }).optional(),
  guests: z.string().min(1, { message: "Please enter number of guests" }).optional(),
  resort: z.string().optional(),
  packageType: z.string().optional()
});
