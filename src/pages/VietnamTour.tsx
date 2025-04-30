
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { FeaturesGrid } from "@/components/poland-tour/FeaturesGrid";
import { Card } from "@/components/ui/card";
import { PackageCard } from "@/components/packages2/PackageCard";
import { BookingForm } from "@/components/poland-tour/BookingForm";
import { BookingsTable } from "@/components/poland-tour/BookingsTable";
import { vietnamPackages } from "@/data/packages2/packages/vietnam";

const VietnamTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [bookings, setBookings] = useState<any[]>([]);
  const [selectedPackage, setSelectedPackage] = useState(vietnamPackages[0]);

  const content = {
    en: {
      title: "Vietnam Tour Packages",
      description: "Explore the vibrant culture, breathtaking landscapes and rich history of Vietnam",
      features: [
        "Private airport transfers",
        "4-star comfortable hotels",
        "Daily breakfast included",
        "Expert local guides"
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
      title: "باقات فيتنام السياحية",
      description: "استكشف الثقافة النابضة بالحياة، المناظر الطبيعية الخلابة والتاريخ الغني لفيتنام",
      features: [
        "استقبال وتوديع",
        "فندق 4 نجوم",
        "وجبة إفطار لشخصين",
        "مرشد سياحي متخصص"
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
    const bookingData = {
      ...formData,
      package: selectedPackage.title,
      price: selectedPackage.price,
    };
    setBookings([...bookings, bookingData]);
  };

  const text = isEnglish ? content.en : content.ar;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-green-900 to-gray-900">
      <Navbar />
      
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/ec028f30-10d5-4b62-8969-dd2d127dce50.png')] bg-cover bg-center"></div>
        <div className="relative z-10 container mx-auto px-4">
          <HeroSection title={text.title} description={text.description} />
          <FeaturesGrid features={text.features} />

          <div className="max-w-7xl mx-auto mt-12">
            <h2 className="text-3xl font-bold text-white mb-8 text-center font-tajawal">
              {isEnglish ? "Vietnam Tour Packages" : "باقات فيتنام السياحية"}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {vietnamPackages.map((pkg, index) => (
                <div key={index} className="h-full">
                  <PackageCard
                    package={pkg}
                    onClick={() => setSelectedPackage(pkg)}
                    isSelected={pkg.id === selectedPackage.id}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-lg mx-auto mt-16" id="booking-form">
            <Card className="p-8 bg-white/5 backdrop-blur-lg border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-6 text-center font-tajawal">
                {isEnglish ? "Book Your Vietnam Tour" : "احجز جولتك إلى فيتنام"}
              </h3>
              <BookingForm
                formLabels={text.formLabels}
                onSubmit={handleSubmit}
              />
            </Card>
          </div>

          {bookings.length > 0 && (
            <BookingsTable
              bookings={bookings}
              formLabels={text.formLabels}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default VietnamTour;
