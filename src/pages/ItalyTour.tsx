
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { FeaturesGrid } from "@/components/poland-tour/FeaturesGrid";
import { HotelSection } from "@/components/thailand/HotelSection";
import { BookingSection } from "@/components/thailand/BookingSection";
import { RussiaHotelCard } from "@/components/russia/RussiaHotelCard";

const ItalyTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [bookings, setBookings] = useState<any[]>([]);
  const [selectedHotel, setSelectedHotel] = useState<any>(null);

  const content = {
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
        description: "ايطاليا 10 ايام\nكومو - فيرونا - ميلانو \nسياره من المطار \nفندق كومو \nفندق فيرونا \nفندق ميلانو \nافطار لشخصين\n\n12600 ريال",
        price: "12600 ريال",
        images: ["/lovable-uploads/a983bfde-fee8-417e-9133-e9397d7f2e1a.png"]
      },
      {
        title: "برنامج 2",
        stars: 5,
        description: "شمال ايطاليا 10 ايام\nكومو - اورتساي - قردا - ميلانو\nسياره من المطار\nفندق كومو\nفندق اورتساي\nفندق قاردا\nفندق ميلان\nافطار لشخصين\n\n14200 ريال",
        price: "14200 ريال",
        images: ["/lovable-uploads/2353ab10-9cbb-4b45-b5d6-442a0ed283f3.png"]
      },
      {
        title: "برنامج 3",
        stars: 5,
        description: "شمال ايطاليا - النمسا 13 يوم\nكومو - اورتساي - زلمسى- فيرونا - ميلانو\nسياره من المطار\nفندق كومو\nفندق اورتساي\nفندق زلمسى\nفندق فيرونا\nفندق ميلان\nافطار لشخصين\n\n16800 ريال",
        price: "16800 ريال",
        images: ["/lovable-uploads/fb0d4ce0-e3b2-4e4a-9f4c-3056ddfaf7bc.png"]
      },
      {
        title: "باكج 4",
        stars: 5,
        description: "ايطاليا و سويسرا 13 يوم\nكومو - وينجن - انترلاكن - ميلانو\nسياره من المطار\nفندق كومو\nفندق وينجن\nفندق انترلاكن\nفندق ميلانو\nافطار لشخصين\n\n22522 ريال",
        price: "22522 ريال",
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
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-green-900 to-gray-900">
      <Navbar />
      
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/a983bfde-fee8-417e-9133-e9397d7f2e1a.png')] bg-cover bg-center"></div>
        <div className="relative z-10 container mx-auto px-4">
          <HeroSection title={content.title} description={content.description} />
          <FeaturesGrid features={content.features} />

          <section className="py-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-10 text-white text-center font-tajawal">
              الإقامات الفاخرة
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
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

export default ItalyTour;
