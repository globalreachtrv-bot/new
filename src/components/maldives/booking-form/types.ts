
import { z } from "zod";

export const formSchema = z.object({
  resort: z.string({
    required_error: "Please select a resort",
  }),
  price: z.string(),
  date: z.date({
    required_error: "Please select a date",
  }),
  fullName: z.string().min(2, {
    message: "Name must be at least 2 characters",
  }),
  phone: z.string().min(10, {
    message: "Phone number must be at least 10 digits",
  }),
  email: z.string().email({ message: "Please enter a valid email" }).optional().or(z.literal("")),
});

export type FormValues = z.infer<typeof formSchema>;

export const resorts = [
  {
    name: "منتجع وسبا هيداوي بيتش",
    price: "17300"
  },
  {
    name: "منتجع هارد روك المالديف",
    price: "23380"
  },
  {
    name: "منتجع فيلاسارو المالديف",
    price: "19400"
  },
  {
    name: "منتجع دوسيت ثاني المالديف",
    price: "16760"
  },
  {
    name: "منتجع إيمرالد المالديف",
    price: "24500"
  },
  {
    name: "أنانتارا كيهافا فيلاز",
    price: "28300"
  },
  {
    name: "والدورف أستوريا المالديف",
    price: "32200"
  },
  {
    name: "كونراد المالديف",
    price: "26750"
  }
];

export const resortsAr = [
  {
    name: "منتجع وسبا هيداوي بيتش",
    price: "17300"
  },
  {
    name: "منتجع هارد روك المالديف",
    price: "23380"
  },
  {
    name: "منتجع فيلاسارو المالديف",
    price: "19400"
  },
  {
    name: "منتجع دوسيت ثاني المالديف",
    price: "16760"
  },
  {
    name: "منتجع إيمرالد المالديف",
    price: "24500"
  },
  {
    name: "أنانتارا كيهافا فيلاز",
    price: "28300"
  },
  {
    name: "والدورف أستوريا المالديف",
    price: "32200"
  },
  {
    name: "كونراد المالديف",
    price: "26750"
  }
];
