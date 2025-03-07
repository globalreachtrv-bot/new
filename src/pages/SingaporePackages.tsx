
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { PackageCard } from "@/components/home/PackageCard";
import { motion } from "framer-motion";
import { SingaporeBookingForm } from "@/components/singapore/SingaporeBookingForm";

const SingaporePackages = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [showBookingForm, setShowBookingForm] = useState(true); // Changed to true to show booking form by default

  const packages = [
    {
      title: isEnglish ? "5 Days Package" : "باكج 5 أيام",
      description: isEnglish 
        ? "5 Days\n5-Star Hotel\nBreakfast Included\nAirport Transfers\nCity Tours" 
        : "5 أيام\nفندق 5 نجوم\nشامل الإفطار\nشامل الاستقبال والتوديع\nشامل الجولات السياحية",
      price: isEnglish ? "From $800" : "من 800 دولار",
      image: "/lovable-uploads/95472127-29a4-4561-97bd-2b160d70a083.png"
    },
    {
      title: isEnglish ? "6 Days Package" : "باكج 6 أيام",
      description: isEnglish 
        ? "6 Days\n5-Star Hotel\nBreakfast Included\nAirport Transfers\nCity Tours" 
        : "6 أيام\nفندق 5 نجوم\nشامل الإفطار\nشامل الاستقبال والتوديع\nشامل الجولات السياحية",
      price: isEnglish ? "From $1,200" : "من 1,200 دولار",
      image: "/lovable-uploads/287e2a53-5e97-4fb5-abde-1309426ecd56.png"
    },
    {
      title: isEnglish ? "8 Days Package" : "باكج 8 أيام",
      description: isEnglish 
        ? "8 Days\n5-Star Hotel\nBreakfast Included\nAirport Transfers\nCity Tours" 
        : "8 أيام\nفندق 5 نجوم\nشامل الإفطار\nشامل الاستقبال والتوديع\nشامل الجولات السياحية",
      price: isEnglish ? "From $1,500" : "من 1,500 دولار",
      image: "/lovable-uploads/990eb21b-9a7d-4024-9bf9-2cd329f4c6dd.png"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="w-full h-[300px] relative overflow-hidden">
        <img 
          src="/lovable-uploads/87d90ed3-6ab2-47c2-bbda-d97cfdc72f16.png"
          alt="Singapore Packages Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white font-tajawal mb-4">
              {isEnglish ? "Singapore Packages" : "باقات سنغافورة"}
            </h1>
            <p className="text-xl text-white/90 font-tajawal">
              {isEnglish 
                ? "Explore the Dream City" 
                : "اكتشف مدينة الأحلام"}
            </p>
          </motion.div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12">
        {!showBookingForm ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {packages.map((pkg, index) => (
                <PackageCard
                  key={index}
                  package={pkg}
                  buttonText={isEnglish ? "Book Now" : "احجز الآن"}
                  onClick={() => setShowBookingForm(true)}
                />
              ))}
            </div>
            <div className="mt-8 text-center">
              <button
                onClick={() => setShowBookingForm(true)}
                className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-md font-tajawal"
              >
                {isEnglish ? "Book Your Singapore Adventure" : "احجز مغامرتك في سنغافورة"}
              </button>
            </div>
          </>
        ) : (
          <div className="max-w-3xl mx-auto">
            <button
              onClick={() => setShowBookingForm(false)}
              className="mb-6 flex items-center text-primary hover:text-primary/80 font-tajawal"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              {isEnglish ? "Back to packages" : "العودة إلى الباقات"}
            </button>
            <SingaporeBookingForm />
          </div>
        )}
      </main>
    </div>
  );
};

export default SingaporePackages;
