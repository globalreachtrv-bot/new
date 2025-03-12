
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { CairoHotelCard } from "@/components/hotels/CairoHotelCard";
import { cairoHotelsContent } from "@/data/cairoHotelsContent";
import { CairoHotelBookingForm } from "@/components/cairo/CairoHotelBookingForm";
import { MoscowHotelsGrid } from "@/components/moscow/MoscowHotelsGrid";

const CairoHotels = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedHotel, setSelectedHotel] = useState<{ title: string; price: string } | null>(null);

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = cairoHotelsContent[currentLang];
  
  // Sharm El Sheikh resorts data
  const sharmResorts = [
    {
      title: isEnglish ? "Rixos Premium Seagate" : "ريكسوس بريميوم سيجيت",
      images: ["/lovable-uploads/46c409f2-0cec-4392-8350-9ff719792b78.png"],
      price: isEnglish ? "8,042 SAR" : "8,042 ريال",
      stars: 5,
      description: isEnglish 
        ? "5 Days\nDeluxe Room\nAll meals included\nTax Included\nPrice: 8,042 SAR" 
        : "٥ أيام\nغرفة ديلوكس\nشامل جميع الوجبات\nشامل الضريبة\nالسعر: 8,042 ريال"
    },
    {
      title: isEnglish ? "Baron Resort Sharm El Sheikh" : "بارون ريزورت شرم الشيخ",
      images: ["https://images.unsplash.com/photo-1582719508461-905c673771fd"],
      price: isEnglish ? "3,387 SAR" : "3,387 ريال",
      stars: 5,
      description: isEnglish 
        ? "5 Days\nDeluxe Room\nAll meals included\nTax Included\nPrice: 3,387 SAR" 
        : "٥ أيام\nغرفة ديلوكس\nشامل جميع الوجبات\nشامل الضريبة\nالسعر: 3,387 ريال"
    },
    {
      title: isEnglish ? "Mövenpick Resort Sharm El Sheikh" : "منتجع موڤنبيك شرم الشيخ",
      images: ["https://images.unsplash.com/photo-1540541338287-41700207dee6"],
      price: isEnglish ? "3,013 SAR" : "3,013 ريال",
      stars: 5,
      description: isEnglish 
        ? "5 Days\nDeluxe Room\nAll meals included\nTax Included\nPrice: 3,013 SAR" 
        : "٥ أيام\nغرفة ديلوكس\nشامل جميع الوجبات\nشامل الضريبة\nالسعر: 3,013 ريال"
    },
    {
      title: isEnglish ? "Marriott Beach Resort Sharm El Sheikh" : "ماريوت الشاطىء شرم الشيخ",
      images: ["/lovable-uploads/003d27cb-133b-4866-b1bc-de48a77d6670.png"],
      price: isEnglish ? "2,926 SAR" : "2,926 ريال",
      stars: 5,
      description: isEnglish 
        ? "5 Days\nDeluxe Room\nAll meals included\nTax Included\nPrice: 2,926 SAR" 
        : "٥ أيام\nغرفة ديلوكس\nشامل جميع الوجبات\nشامل الضريبة\nالسعر: 2,926 ريال"
    }
  ];

  const handleBookNow = (hotel: { title: string; price: string }) => {
    setSelectedHotel(hotel);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="w-full h-[350px] relative overflow-hidden">
        <img 
          src="/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png"
          alt="Cairo Hotels Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center px-4"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white font-tajawal mb-4">
              {text.title}
            </h1>
            <p className="text-xl text-white/90 font-tajawal max-w-2xl mx-auto">
              {text.subtitle}
            </p>
          </motion.div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-16">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold text-center mb-10 font-tajawal">
            {isEnglish ? "Cairo Luxury Hotels" : "فنادق القاهرة الفاخرة"}
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {text.hotels.map((hotel, index) => (
              <CairoHotelCard
                key={index}
                {...hotel}
                onBookNow={handleBookNow}
                bookNowText={text.bookNow}
                index={index}
              />
            ))}
          </div>
        </motion.div>
        
        {/* Sharm El Sheikh Resorts Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 mb-20"
        >
          <h2 className="text-3xl font-bold text-center mb-10 font-tajawal">
            {isEnglish ? "Sharm El Sheikh Resorts" : "منتجعات شرم الشيخ"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {sharmResorts.map((resort, index) => (
              <CairoHotelCard
                key={`sharm-${index}`}
                title={resort.title}
                images={resort.images}
                stars={resort.stars}
                description={resort.description}
                onBookNow={handleBookNow}
                bookNowText={text.bookNow}
                index={index + text.hotels.length}
              />
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-md"
          id="booking-form"
        >
          <h2 className="text-3xl font-bold text-center mb-8 font-tajawal">
            {isEnglish ? "Book Your 5 Days Stay" : "احجز إقامتك ٥ أيام"}
          </h2>
          <CairoHotelBookingForm selectedHotel={selectedHotel} />
        </motion.div>
      </main>
    </div>
  );
};

export default CairoHotels;
