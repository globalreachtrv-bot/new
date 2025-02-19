
import * as React from "react";
import { useContext, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { LanguageContext } from "../App";
import { toast } from "sonner";
import { CarDeals } from "@/components/cars/CarDeals";
import { CarBookingForm } from "@/components/cars/CarBookingForm";
import { BookingsTable } from "@/components/cars/BookingsTable";
import { FormData, Booking } from "@/components/cars/types";

const Cars: React.FC = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [pickupDate, setPickupDate] = useState<Date>();
  const [returnDate, setReturnDate] = useState<Date>();
  const [formData, setFormData] = useState<FormData>({
    pickupAirport: "",
    returnAirport: "",
    passengers: "",
    name: "",
    mobile: "",
    email: ""
  });
  const [bookings, setBookings] = useState<Booking[]>([]);

  const content = {
    en: {
      title: "Car Rentals",
      subtitle: "Explore our wide range of vehicles for rent",
      form: {
        pickupAirport: "Pickup Airport",
        returnAirport: "Return Airport",
        passengers: "Number of Passengers",
        pickupDate: "Pickup Date",
        returnDate: "Return Date",
        name: "Full Name",
        mobile: "Mobile Number",
        email: "Email",
        submit: "Book Now",
        placeholder: {
          pickupAirport: "Select pickup airport",
          returnAirport: "Select return airport",
          passengers: "Enter number of passengers",
          name: "Enter your full name",
          mobile: "Enter your mobile number",
          email: "Enter your email"
        }
      },
      deals: [
        {
          title: "Car Rental in Morocco & Tunisia",
          description: "Toyota Land Cruiser or similar",
          price: "Starting from $80/day",
          features: "Automatic, 7 Seats, GPS, Local Tour Guide Available",
          image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "Family Van in Germany",
          description: "Mercedes-Benz V-Class or similar",
          price: "Starting from €90/day",
          features: "Automatic, 8 Seats, GPS, WiFi, Child Seats Available",
          image: "/lovable-uploads/b6de10e1-075b-4684-8b81-a59a556e6a5b.png"
        },
        {
          title: "Car Rental in Europe",
          description: "BMW 5 Series or similar",
          price: "Starting from $80/day",
          features: "Automatic, 5 Seats, Full Options",
          image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80"
        }
      ]
    },
    ar: {
      title: "تأجير السيارات",
      subtitle: "اكتشف مجموعتنا الواسعة من السيارات للإيجار",
      form: {
        pickupAirport: "مطار الاستلام",
        returnAirport: "مطار التسليم",
        passengers: "عدد الركاب",
        pickupDate: "تاريخ الاستلام",
        returnDate: "تاريخ التسليم",
        name: "الاسم الكامل",
        mobile: "رقم الجوال",
        email: "البريد الإلكتروني",
        submit: "احجز الآن",
        placeholder: {
          pickupAirport: "اختر مطار الاستلام",
          returnAirport: "اختر مطار التسليم",
          passengers: "أدخل عدد الركاب",
          name: "أدخل اسمك الكامل",
          mobile: "أدخل رقم جوالك",
          email: "أدخل بريدك الإلكتروني"
        }
      },
      deals: [
        {
          title: "تأجير سيارات في المغرب وتونس",
          description: "تويوتا لاندكروزر أو مماثل",
          price: "تبدأ من 300 ريال/يوم",
          features: "أوتوماتيك، 7 مقاعد، GPS، مرشد سياحي محلي متوفر",
          image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "فان عائلي في ألمانيا",
          description: "مرسيدس بنز V-Class أو مماثل",
          price: "تبدأ من 340 ريال/يوم",
          features: "أوتوماتيك، 8 مقاعد، GPS، واي فاي، مقاعد أطفال متوفرة",
          image: "/lovable-uploads/b6de10e1-075b-4684-8b81-a59a556e6a5b.png"
        },
        {
          title: "تأجير سيارات في أوروبا",
          description: "بي إم دبليو الفئة الخامسة أو مماثل",
          price: "تبدأ من 300 ريال/يوم",
          features: "أوتوماتيك، 5 مقاعد، مواصفات كاملة",
          image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80"
        }
      ]
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pickupDate || !returnDate) {
      toast.error(isEnglish ? "Please select dates" : "الرجاء اختيار التواريخ");
      return;
    }
    
    setBookings([...bookings, { ...formData, pickupDate, returnDate }]);
    
    toast.success(
      isEnglish 
        ? "Booking request sent successfully!" 
        : "تم إرسال طلب الحجز بنجاح!"
    );
  };

  const airports = [
    { value: "cmn", label: isEnglish ? "Casablanca Airport" : "مطار الدار البيضاء" },
    { value: "tun", label: isEnglish ? "Tunis Airport" : "مطار تونس" },
    { value: "cdg", label: isEnglish ? "Paris Charles de Gaulle Airport" : "مطار شارل ديغول باريس" },
    { value: "bcn", label: isEnglish ? "Barcelona Airport" : "مطار برشلونة" },
    { value: "agp", label: isEnglish ? "Malaga Airport" : "مطار ملقا" },
    { value: "mad", label: isEnglish ? "Madrid Airport" : "مطار مدريد" },
    { value: "waw", label: isEnglish ? "Warsaw Airport" : "مطار وارسو" },
    { value: "hrk", label: isEnglish ? "Kharkiv Airport" : "مطار خاركوف" },
    { value: "vie", label: isEnglish ? "Vienna Airport" : "مطار فيينا" },
    { value: "szg", label: isEnglish ? "Salzburg Airport" : "مطار سالزبورغ" },
    { value: "muc", label: isEnglish ? "Munich Airport" : "مطار ميونخ" },
    { value: "fra", label: isEnglish ? "Frankfurt Airport" : "مطار فرانكفورت" },
    { value: "ams", label: isEnglish ? "Amsterdam Airport" : "مطار أمستردام" },
    { value: "prg", label: isEnglish ? "Prague Airport" : "مطار براغ" },
    { value: "gva", label: isEnglish ? "Geneva Airport" : "مطار جنيف" },
    { value: "fco", label: isEnglish ? "Rome Airport" : "مطار روما" },
    { value: "mxp", label: isEnglish ? "Milan Airport" : "مطار ميلانو" },
    { value: "vlc", label: isEnglish ? "Valencia Airport" : "مطار فالنسيا" },
    { value: "bud", label: isEnglish ? "Budapest Airport" : "مطار بودابست" },
    { value: "dxb", label: isEnglish ? "Dubai Airport" : "مطار دبي" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-tajawal font-bold text-primary mb-4">
            {text.title}
          </h1>
          <p className="text-xl text-gray-600 font-tajawal">
            {text.subtitle}
          </p>
        </motion.div>

        <CarDeals deals={text.deals} />
        
        <CarBookingForm
          text={text}
          isEnglish={isEnglish}
          airports={airports}
          formData={formData}
          pickupDate={pickupDate}
          returnDate={returnDate}
          onSubmit={handleSubmit}
          setFormData={setFormData}
          setPickupDate={setPickupDate}
          setReturnDate={setReturnDate}
        />

        <BookingsTable
          bookings={bookings}
          text={text}
          isEnglish={isEnglish}
        />
      </main>
    </div>
  );
};

export default Cars;
