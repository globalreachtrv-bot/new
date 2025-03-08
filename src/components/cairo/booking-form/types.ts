
import { z } from "zod";

export const formSchema = z.object({
  hotel: z.string({
    required_error: "Please select a hotel",
  }),
  price: z.string(),
  date: z.date({
    required_error: "Please select a date",
  }),
  checkOut: z.date().optional(),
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

export const hotels = [
  {
    name: "Conrad Cairo Hotel",
    price: "4631"
  },
  {
    name: "Sofitel El Gezirah",
    price: "5902"
  },
  {
    name: "Cairo Marriott Hotel",
    price: "3935"
  },
  {
    name: "Fairmont Nile City",
    price: "4543"
  },
  {
    name: "InterContinental Cairo Semiramis",
    price: "4191"
  },
  {
    name: "Ramses Hilton",
    price: "3437"
  },
  {
    name: "Four Seasons Hotel Cairo at Nile Plaza",
    price: "7368"
  },
  {
    name: "Sheraton Cairo Hotel",
    price: "4655"
  },
  {
    name: "Rixos Premium Seagate",
    price: "8042"
  },
  {
    name: "Baron Resort Sharm El Sheikh",
    price: "3387"
  },
  {
    name: "Mövenpick Resort Sharm El Sheikh",
    price: "3013"
  },
  {
    name: "Marriott Beach Resort Sharm El Sheikh",
    price: "2926"
  }
];

export const hotelsAr = [
  {
    name: "فندق كونراد القاهرة",
    price: "4631"
  },
  {
    name: "سوفيتيل الجزيرة",
    price: "5902"
  },
  {
    name: "فندق ماريوت القاهرة",
    price: "3935"
  },
  {
    name: "فيرمونت النيل",
    price: "4543"
  },
  {
    name: "فندق إنتركونتيننتال القاهرة سميراميس",
    price: "4191"
  },
  {
    name: "فندق رامسيس هيلتون",
    price: "3437"
  },
  {
    name: "فندق فور سيزونس القاهرة في نايل بلازا",
    price: "7368"
  },
  {
    name: "فندق شيراتون القاهرة",
    price: "4655"
  },
  {
    name: "ريكسوس بريميوم سيجيت",
    price: "8042"
  },
  {
    name: "بارون ريزورت شرم الشيخ",
    price: "3387"
  },
  {
    name: "منتجع موڤنبيك شرم الشيخ",
    price: "3013"
  },
  {
    name: "ماريوت الشاطىء شرم الشيخ",
    price: "2926"
  }
];
