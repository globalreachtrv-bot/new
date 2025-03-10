
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { FeaturesGrid } from "@/components/poland-tour/FeaturesGrid";
import { RussiaBookingForm } from "@/components/russia/BookingForm";
import { Car, Hotel, Coffee, Train } from "lucide-react";

const RussiaTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [bookings, setBookings] = useState<any[]>([]);
  const [selectedHotel, setSelectedHotel] = useState<{ title: string; price: string } | null>(null);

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
          description: "Airport pickup and drop-off\nMercure Arbat Moscow Hotel\nHotel Liga St. Petersburg\nBreakfast for two\nRound-trip train tickets\n\n8600 SAR",
          price: "$210/night",
          images: ["/lovable-uploads/8ad3b3f4-c1bf-4801-82b5-46b4cd1824c9.png"]
        },
        {
          title: "Package 3",
          stars: 5,
          description: "Airport pickup and drop-off\nProsko Moscow Hotel\nOnyx Hotel St. Petersburg\nBreakfast for two\nRound-trip train tickets\n\n9500 SAR",
          price: "$230/night",
          images: ["/lovable-uploads/366d198f-9af6-40eb-bf53-d77b8c0787af.png"]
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
          description: "استقبال و توصيل \nفندق ميركيور أربات موسكفا موسكو \nHotel Liga St. Petersburg\nافطار لشخصين\nتذاكر قطار ذهاب وعودة \n\n8600 ريال",
          price: "$210/ليلة",
          images: ["/lovable-uploads/8ad3b3f4-c1bf-4801-82b5-46b4cd1824c9.png"]
        },
        {
          title: "باكج 3",
          stars: 5,
          description: "استقبال و توصيل \nفندق بروسكو موسكو \nفندق أونيكس سانت بطرسبرغ\nافطار لشخصين\nتذاكر قطار ذهاب وعودة \n\n9500 ريال",
          price: "$230/ليلة",
          images: ["/lovable-uploads/366d198f-9af6-40eb-bf53-d77b8c0787af.png"]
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

  const handleBookNow = (hotel: any) => {
    setSelectedHotel({
      title: hotel.title,
      price: hotel.description.split('\n').find((line: string) => 
        (line.includes('SAR') || line.includes('ريال'))) || ""
    });
    
    // Scroll to booking form
    const bookingForm = document.querySelector("#booking-form");
    if (bookingForm) {
      bookingForm.scrollIntoView({ behavior: "smooth" });
    }
  };

  const text = isEnglish ? content.en : content.ar;

  // Helper function to determine which icon to show for each line
  const getIconForLine = (line: string) => {
    if (line.includes("استقبال") || line.includes("توصيل") || line.includes("Airport pickup")) {
      return <Car className="w-4 h-4 text-blue-500" />;
    } else if (line.includes("فندق") || line.includes("Hotel")) {
      return <Hotel className="w-4 h-4 text-blue-500" />;
    } else if (line.includes("افطار") || line.includes("Breakfast")) {
      return <Coffee className="w-4 h-4 text-blue-500" />;
    } else if (line.includes("قطار") || line.includes("train")) {
      return <Train className="w-4 h-4 text-blue-500" />;
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-red-900 to-gray-900">
      <Navbar />
      
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/a987e292-c472-4109-a5ea-4817d46d2f28.png')] bg-cover bg-center"></div>
        <div className="relative z-10 container mx-auto px-4">
          <HeroSection title={text.title} description={text.description} />
          <FeaturesGrid features={text.features} />

          <div className="max-w-6xl mx-auto my-12">
            <h2 className="text-3xl font-bold text-white mb-8 text-center font-tajawal">
              {isEnglish ? "Luxury Accommodations" : "الإقامات الفاخرة"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {text.hotels.map((hotel, index) => (
                <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden h-full flex flex-col">
                  <div className="relative h-48">
                    <img 
                      src={hotel.images[0]} 
                      alt={hotel.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="p-4 flex-grow">
                    <div className="flex items-center mb-3">
                      <h3 className="text-lg font-semibold font-tajawal">{hotel.title}</h3>
                    </div>
                    
                    <div className="space-y-2 text-sm text-gray-700 font-tajawal">
                      {hotel.description.split('\n').map((paragraph, i) => {
                        if (paragraph.trim() === "") return null;
                        
                        // Check if this is the price line
                        const isPrice = paragraph.includes('ريال') || paragraph.includes('SAR');
                        // Get the appropriate icon for this line
                        const icon = getIconForLine(paragraph);
                        
                        return (
                          <div key={i} className="flex items-start gap-2">
                            {icon && <span className="flex-shrink-0 mt-0.5">{icon}</span>}
                            {isPrice ? (
                              <p className="text-red-600 font-bold text-lg">{paragraph}</p>
                            ) : (
                              <p>{paragraph}</p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  
                  <div className="px-4 pb-4 mt-auto">
                    <button 
                      onClick={() => handleBookNow(hotel)}
                      className="w-full bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700 transition-colors font-tajawal"
                    >
                      {isEnglish ? "Book Now" : "احجز الآن"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <RussiaBookingForm 
            formLabels={text.formLabels}
            bookings={bookings}
            isEnglish={isEnglish}
            onSubmit={handleSubmit}
            hotels={text.hotels}
            selectedHotel={selectedHotel}
          />
        </div>
      </div>
    </div>
  );
};

export default RussiaTour;
