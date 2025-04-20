
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { FeaturesGrid } from "@/components/poland-tour/FeaturesGrid";
import { HotelSection } from "@/components/thailand/HotelSection";
import { BookingSection } from "@/components/thailand/BookingSection";

const NetherlandsTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [bookings, setBookings] = useState<any[]>([]);

  const content = {
    en: {
      title: "10-Day Turkey Package",
      description: "Explore the enchanting blend of history, culture, and stunning landscapes across Turkey's most iconic destinations",
      features: [
        "Private airport transfers",
        "Luxury 5-star hotels",
        "Daily Turkish breakfast",
        "Guided tours of historic sites"
      ],
      hotels: [
        {
          title: "Istanbul Bosphorus Hotel",
          stars: 5,
          description: "Luxurious hotel with panoramic views of the Bosphorus Strait",
          price: "$250/night",
          images: ["/lovable-uploads/3ec77be5-21a0-446f-838d-48ad2b2ba0ba.png"]
        },
        {
          title: "Cappadocia Cave Resort",
          stars: 5,
          description: "Unique cave hotel in the heart of Cappadocia's magical landscape",
          price: "$230/night",
          images: ["/lovable-uploads/8aeaca38-c638-431e-8a66-3852edc2ccf9.png"]
        },
        {
          title: "Antalya Coastal Resort",
          stars: 5,
          description: "Elegant resort on the stunning Turkish Riviera",
          price: "$210/night",
          images: ["/lovable-uploads/8aeaca38-c638-431e-8a66-3852edc2ccf9.png"]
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
      title: "باقة تركيا - 10 أيام",
      description: "استكشف المزيج الساحر من التاريخ والثقافة والمناظر الطبيعية الخلابة في أشهر وجهات تركيا",
      features: [
        "نقل خاص من المطار",
        "فنادق 5 نجوم فاخرة",
        "إفطار تركي يومياً",
        "جولات مرشدة للمواقع التاريخية"
      ],
      hotels: [
        {
          title: "فندق البوسفور اسطنبول",
          stars: 5,
          description: "فندق فاخر مع إطلالات بانورامية على مضيق البوسفور",
          price: "250 دولار/ليلة",
          images: ["/lovable-uploads/3ec77be5-21a0-446f-838d-48ad2b2ba0ba.png"]
        },
        {
          title: "منتجع كبادوكيا الكهفي",
          stars: 5,
          description: "فندق كهفي فريد في قلب المناظر الطبيعية السحرية لكبادوكيا",
          price: "230 دولار/ليلة",
          images: ["/lovable-uploads/8aeaca38-c638-431e-8a66-3852edc2ccf9.png"]
        },
        {
          title: "منتجع أنطاليا الساحلي",
          stars: 5,
          description: "منتجع أنيق على الريفييرا التركية الرائعة",
          price: "210 دولار/ليلة",
          images: ["/lovable-uploads/8aeaca38-c638-431e-8a66-3852edc2ccf9.png"]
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
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-orange-900 to-gray-900">
      <Navbar />
      
      <div className="relative pt-24 pb-16">
        <div 
          className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/3ec77be5-21a0-446f-838d-48ad2b2ba0ba.png')] bg-cover bg-center"
        >
        </div>
        <div className="relative z-10 container mx-auto px-4">
          <HeroSection title={text.title} description={text.description} />
          <FeaturesGrid features={text.features} />

          <HotelSection 
            title={isEnglish ? "Luxurious Accommodations" : "الإقامات الفاخرة"}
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

export default NetherlandsTour;
