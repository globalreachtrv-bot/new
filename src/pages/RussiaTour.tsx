
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { FeaturesGrid } from "@/components/poland-tour/FeaturesGrid";
import { BookingSection } from "@/components/thailand/BookingSection";
import { RussiaHotelCard } from "@/components/russia/RussiaHotelCard";

const RussiaTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [bookings, setBookings] = useState<any[]>([]);
  const [selectedHotel, setSelectedHotel] = useState<any>(null);

  const content = {
    title: "باقة روسيا - 10 أيام",
    description: "استكشف التاريخ الغني والعمارة الرائعة وجمال الطبيعة في روسيا",
    features: [
      "استلام وتوصيل من وإلى المطار",
      "فنادق 5 نجوم",
      "إفطار يومي",
      "تذاكر قطار"
    ],
    hotels: [
      {
        title: "باكج 1",
        stars: 5,
        description: "موسكو - سانت بطرسبرغ\nاستقبال وتوصيل\nفندق موسكو\nفندق سانت بطرسبرغ\nافطار لشخصين\nتذاكر قطار ذهاب وعودة",
        price: "8,600 ريال",
        images: ["/lovable-uploads/6cb6c882-d434-476e-8087-4d9aa0a36e9e.png"]
      },
      {
        title: "باكج 2",
        stars: 5,
        description: "موسكو - سوتشي - سانت بطرسبرغ\nاستقبال وتوصيل\nفندق موسكو\nفندق سوتشي\nفندق سانت بطرسبرغ\nافطار لشخصين\nتذاكر طيران داخلي",
        price: "10,200 ريال",
        images: ["/lovable-uploads/a987e292-c472-4109-a5ea-4817d46d2f28.png"]
      },
      {
        title: "باكج 3",
        stars: 5,
        description: "موسكو - كازان - سانت بطرسبرغ\nاستقبال وتوصيل\nفندق موسكو\nفندق كازان\nفندق سانت بطرسبرغ\nافطار لشخصين\nتذاكر قطار",
        price: "9,800 ريال",
        images: ["/lovable-uploads/a987e292-c472-4109-a5ea-4817d46d2f28.png"]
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
  };

  const handleSubmit = (formData: any) => {
    // Add price data from the selected hotel if not provided
    if (!formData.price && formData.packageType) {
      const selectedPackage = content.hotels.find(h => h.title === formData.packageType);
      if (selectedPackage) {
        formData.price = selectedPackage.price;
      }
    }
    
    setBookings([...bookings, formData]);
  };

  const handleBookNow = (hotel: any) => {
    setSelectedHotel(hotel);
    // Scroll to booking form
    const bookingSection = document.getElementById('booking-section');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-red-900 to-gray-900">
      <Navbar />
      
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/a987e292-c472-4109-a5ea-4817d46d2f28.png')] bg-cover bg-center"></div>
        <div className="relative z-10 container mx-auto px-4">
          <HeroSection title={content.title} description={content.description} />
          <FeaturesGrid features={content.features} />

          <section className="py-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-10 text-white text-center font-tajawal">
              الإقامات الفاخرة
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {content.hotels.map((hotel, index) => (
                <RussiaHotelCard 
                  key={index}
                  hotel={hotel}
                  index={index}
                  isEnglish={isEnglish}
                  onBookNow={() => handleBookNow(hotel)}
                />
              ))}
            </div>
          </section>

          <div id="booking-section">
            <BookingSection 
              formLabels={content.formLabels}
              bookings={bookings}
              isEnglish={isEnglish}
              onSubmit={handleSubmit}
              selectedHotel={selectedHotel}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RussiaTour;
