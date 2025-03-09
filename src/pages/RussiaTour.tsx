
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { FeaturesGrid } from "@/components/poland-tour/FeaturesGrid";
import { HotelSection } from "@/components/thailand/HotelSection";
import { BookingSection } from "@/components/thailand/BookingSection";

const RussiaTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [bookings, setBookings] = useState<any[]>([]);

  const content = {
    en: {
      title: "10-Day Russia Package",
      description: "Discover the rich history and architectural marvels of Russia",
      features: [
        "Private airport transfers",
        "5-star historic hotels",
        "Daily gourmet breakfast",
        "Exclusive guided tours"
      ],
      hotels: [
        {
          title: "Package 1",
          stars: 5,
          description: "Airport pickup and drop-off\nNational Hotel Moscow Red Square\nCrown Hotel St. Petersburg\nBreakfast for two\nRound-trip train tickets\n\n7500 SAR",
          price: "$220/night",
          images: ["/lovable-uploads/a987e292-c472-4109-a5ea-4817d46d2f28.png"]
        },
        {
          title: "Package 2",
          stars: 5,
          description: "Airport pickup and drop-off\nNational Hotel Moscow Red Square\nCrown Hotel St. Petersburg\nBreakfast for two\nRound-trip train tickets\n\n7500 SAR",
          price: "$210/night",
          images: ["/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png"]
        },
        {
          title: "Package 3",
          stars: 5,
          description: "Airport pickup and drop-off\nNational Hotel Moscow Red Square\nCrown Hotel St. Petersburg\nBreakfast for two\nRound-trip train tickets\n\n7500 SAR",
          price: "$230/night",
          images: ["/lovable-uploads/4e7942ac-5065-4881-b956-5efbc6888516.png"]
        }
      ],
      formLabels: {
        name: "Full Name",
        people: "Number of People",
        date: "Travel Date",
        mobile: "Mobile Number",
        email: "Email (Optional)",
        submit: "Book Now"
      }
    },
    ar: {
      title: "باقة روسيا - 10 أيام",
      description: "اكتشف التاريخ الغني والروائع المعمارية لروسيا",
      features: [
        "نقل خاص من المطار",
        "فنادق تاريخية 5 نجوم",
        "إفطار فاخر يومياً",
        "جولات حصرية مع مرشدين"
      ],
      hotels: [
        {
          title: "باكج 1",
          stars: 5,
          description: "استقبال و توصيل \nفندق ناشيونال موسكو  الساحة الحمرا\nفندق كراون سانت بطرسبرغ \nافطار لشخصين\nتذاكر قطار ذهاب وعودة \n\n7500 ريال",
          price: "$220/ليلة",
          images: ["/lovable-uploads/a987e292-c472-4109-a5ea-4817d46d2f28.png"]
        },
        {
          title: "باكج 2",
          stars: 5,
          description: "استقبال و توصيل \nفندق ناشيونال موسكو الساحة الحمرا\nفندق كراون سانت بطرسبرغ \nافطار لشخصين\nتذاكر قطار ذهاب وعودة \n\n7500 ريال",
          price: "$210/ليلة",
          images: ["/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png"]
        },
        {
          title: "باكج 3",
          stars: 5,
          description: "استقبال و توصيل \nفندق ناشيونال موسكو الساحة الحمرا\nفندق كراون سانت بطرسبرغ \nافطار لشخصين\nتذاكر قطار ذهاب وعودة \n\n7500 ريال",
          price: "$230/ليلة",
          images: ["/lovable-uploads/4e7942ac-5065-4881-b956-5efbc6888516.png"]
        }
      ],
      formLabels: {
        name: "الاسم الكامل",
        people: "عدد الأشخاص",
        date: "تاريخ السفر",
        mobile: "رقم الجوال",
        email: "البريد الإلكتروني (اختياري)",
        submit: "احجز الآن"
      }
    }
  };

  const handleSubmit = (formData: any) => {
    setBookings([...bookings, formData]);
  };

  const text = isEnglish ? content.en : content.ar;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-red-900 to-gray-900">
      <Navbar />
      
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/a987e292-c472-4109-a5ea-4817d46d2f28.png')] bg-cover bg-center"></div>
        <div className="relative z-10 container mx-auto px-4">
          <HeroSection title={text.title} description={text.description} />
          <FeaturesGrid features={text.features} />

          <HotelSection 
            title={isEnglish ? "Luxury Accommodations" : "الإقامات الفاخرة"}
            hotels={text.hotels}
            isEnglish={isEnglish}
          />

          <BookingSection 
            formLabels={text.formLabels}
            bookings={bookings}
            isEnglish={isEnglish}
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </div>
  );
};

export default RussiaTour;
