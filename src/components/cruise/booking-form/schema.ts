
import * as z from "zod";

export const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email(),
  phone: z.string().min(8, {
    message: "Phone number must be at least 8 digits.",
  }),
  numPersons: z.string(),
  cabinType: z.string(),
  travelDate: z.date(),
  notes: z.string().optional(),
});

export type FormValues = z.infer<typeof formSchema>;
