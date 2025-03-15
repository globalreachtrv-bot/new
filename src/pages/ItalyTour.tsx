
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { FeaturesGrid } from "@/components/poland-tour/FeaturesGrid";
import { HotelSection } from "@/components/thailand/HotelSection";
import { BookingSection } from "@/components/thailand/BookingSection";

const ItalyTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [bookings, setBookings] = useState<any[]>([]);

  const content = {
    en: {
      title: "10-Day Italy Package",
      description: "Immerse yourself in art, culture, and cuisine in the heart of Italy",
      features: [
        "Private airport transfers",
        "5-star historic hotels",
        "Daily gourmet breakfast",
        "Exclusive city tours"
      ],
      hotels: [
        {
          title: "Roma Imperial Palace",
          stars: 5,
          description: "Luxury hotel near the Roman Forum\nAirport pickup\nHotel accommodation\nDaily breakfast for two\n$240/night",
          price: "$240/night",
          images: ["/lovable-uploads/a983bfde-fee8-417e-9133-e9397d7f2e1a.png"]
        },
        {
          title: "Florence Art Hotel",
          stars: 5,
          description: "Elegant hotel in the artistic heart of Florence\nAirport pickup\nHotel accommodation\nDaily breakfast for two\n$220/night",
          price: "$220/night",
          images: ["/lovable-uploads/2353ab10-9cbb-4b45-b5d6-442a0ed283f3.png"]
        },
        {
          title: "Venice Canal Suites",
          stars: 5,
          description: "Luxury suites with canal views\nAirport pickup\nHotel accommodation\nDaily breakfast for two\n$260/night",
          price: "$260/night",
          images: ["/lovable-uploads/fb0d4ce0-e3b2-4e4a-9f4c-3056ddfaf7bc.png"]
        },
        {
          title: "Swiss-Italian Getaway",
          stars: 5,
          description: "Experience the best of both Switzerland and Italy\nAirport pickup\nHotel accommodation\nDaily breakfast for two\n$320/night",
          price: "$320/night",
          images: ["/lovable-uploads/cd47224a-4bf4-42ff-9308-b0c215a6e784.png"]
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
      title: "باقة إيطاليا - 10 أيام",
      description: "انغمس في الفن والثقافة و جمال الطبيعه في قلب إيطاليا",
      features: [
        "استلام سياره من المطار",
        "فنادق 4 و 5 نجوم",
        "إفطار فاخر يومياً",
        "برنامج وأحداثيات سياحية"
      ],
      hotels: [
        {
          title: "برنامج 1",
          stars: 5,
          description: "ايطاليا\nكومو - فيرونا - ميلانو \nسياره من المطار \nفندق كومو \nفندق فيرونا \nفندق ميلانو \nافطار لشخصين\n12600 ريال",
          price: "12600 ريال",
          images: ["/lovable-uploads/a983bfde-fee8-417e-9133-e9397d7f2e1a.png"]
        },
        {
          title: "برنامج 2",
          stars: 5,
          description: "شمال ايطاليا\nكومو - اورتساي - قردا - ميلانو\nسياره من المطار\nفندق كومو\nفندق اورتساي\nفندق قاردا\nفندق ميلان\nافطار لشخصين\n10100 ريال",
          price: "10100 ريال",
          images: ["/lovable-uploads/2353ab10-9cbb-4b45-b5d6-442a0ed283f3.png"]
        },
        {
          title: "برنامج 3",
          stars: 5,
          description: "شمال ايطاليا - النمسا 13 يوم\nكومو - اورتساي - زلمسى- فيرونا - ميلانو\nسياره من المطار\nفندق كومو\nفندق اورتساي\nفندق زلمسى\nفندق فيرونا\nفندق ميلان\nافطار لشخصين\n10100 ريال",
          price: "10100 ريال",
          images: ["/lovable-uploads/fb0d4ce0-e3b2-4e4a-9f4c-3056ddfaf7bc.png"]
        },
        {
          title: "باكج 4",
          stars: 5,
          description: "ايطاليا و سويسرا 13 يوم\nكومو - وينجن - انترلاكن - ميلانو\nسياره من المطار\nفندق كومو\nفندق وينجن\nفندق انترلاكن\nفندق ميلانو\nافطار لشخصين\n15600 ريال",
          price: "15600 ريال",
          images: ["/lovable-uploads/cd47224a-4bf4-42ff-9308-b0c215a6e784.png"]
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
    if (!formData.price && formData.packageType) {
      const selectedPackage = text.hotels.find(h => h.title === formData.packageType);
      if (selectedPackage) {
        formData.price = selectedPackage.price;
      }
    }
    
    setBookings([...bookings, formData]);
  };

  const text = isEnglish ? content.en : content.ar;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-green-900 to-gray-900">
      <Navbar />
      
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/a983bfde-fee8-417e-9133-e9397d7f2e1a.png')] bg-cover bg-center"></div>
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

export default ItalyTour;
