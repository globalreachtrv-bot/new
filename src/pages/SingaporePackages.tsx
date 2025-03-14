
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { PackageCard } from "@/components/home/PackageCard";
import { motion } from "framer-motion";
import { SingaporeBookingForm } from "@/components/singapore/SingaporeBookingForm";
import { MapPin, CalendarDays, Hotel, Coffee, Car, Sparkles } from "lucide-react";

const SingaporePackages = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [activeTab, setActiveTab] = useState("packages");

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

  const features = [
    {
      icon: <MapPin className="h-6 w-6" />,
      title: isEnglish ? "City Exploration" : "استكشاف المدينة",
      description: isEnglish 
        ? "Discover Singapore's iconic attractions and hidden gems" 
        : "اكتشف معالم سنغافورة الشهيرة والأماكن الخفية الرائعة"
    },
    {
      icon: <Hotel className="h-6 w-6" />,
      title: isEnglish ? "Luxury Accommodations" : "إقامة فاخرة",
      description: isEnglish 
        ? "Stay in carefully selected 5-star hotels with excellent service" 
        : "إقامة في فنادق 5 نجوم مختارة بعناية مع خدمة ممتازة"
    },
    {
      icon: <CalendarDays className="h-6 w-6" />,
      title: isEnglish ? "Flexible Durations" : "مدد مرنة",
      description: isEnglish 
        ? "Choose the package duration that fits your travel plans" 
        : "اختر مدة الباقة التي تناسب خطط سفرك"
    },
    {
      icon: <Car className="h-6 w-6" />,
      title: isEnglish ? "Transportation Included" : "المواصلات مشمولة",
      description: isEnglish 
        ? "Enjoy hassle-free transportation throughout your stay" 
        : "استمتع بمواصلات مريحة طوال فترة إقامتك"
    },
    {
      icon: <Coffee className="h-6 w-6" />,
      title: isEnglish ? "Daily Breakfast" : "إفطار يومي",
      description: isEnglish 
        ? "Start your day with delicious breakfast options" 
        : "ابدأ يومك بخيارات إفطار شهية"
    },
    {
      icon: <Sparkles className="h-6 w-6" />,
      title: isEnglish ? "Special Experiences" : "تجارب خاصة",
      description: isEnglish 
        ? "Exclusive activities and experiences included in your package" 
        : "أنشطة وتجارب حصرية مشمولة في باقتك"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f8f9fa] to-[#e9ecef]">
      <Navbar />
      
      <div className="w-full h-[50vh] relative overflow-hidden">
        <img 
          src="/lovable-uploads/87d90ed3-6ab2-47c2-bbda-d97cfdc72f16.png"
          alt="Singapore Packages Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center px-4"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white font-tajawal mb-4 tracking-wide">
              {isEnglish ? "Singapore Packages" : "باقات سنغافورة"}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-tajawal">
              {isEnglish 
                ? "Explore the Garden City" 
                : "اكتشف مدينة الحدائق"}
            </p>
            <motion.div 
              className="mt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <button 
                onClick={() => document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-gradient-to-r from-[#33C3F0] to-[#6366F1] hover:from-[#2BB3E0] hover:to-[#5354E1] text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition duration-300 hover:scale-105"
              >
                {isEnglish ? "Book Your Trip Now" : "احجز رحلتك الآن"}
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="mb-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-tajawal mb-4">
              {isEnglish ? "Why Choose Singapore?" : "لماذا سنغافورة؟"}
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#33C3F0] to-[#6366F1] mx-auto mb-6 rounded-full"></div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto font-tajawal">
              {isEnglish 
                ? "Singapore offers a perfect blend of modernity, culture, and natural beauty. Our packages are designed to showcase the best of this amazing destination."
                : "تقدم سنغافورة مزيجًا مثاليًا من الحداثة والثقافة والجمال الطبيعي. صممنا باقاتنا لإظهار أفضل ما في هذه الوجهة المذهلة."}
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-gradient-to-br from-[#33C3F0]/20 to-[#6366F1]/20 rounded-full flex items-center justify-center mb-4">
                  <div className="text-[#33C3F0]">{feature.icon}</div>
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-800 font-tajawal">{feature.title}</h3>
                <p className="text-gray-600 font-tajawal">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-tajawal mb-4">
              {isEnglish ? "Our Singapore Packages" : "باقاتنا إلى سنغافورة"}
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#33C3F0] to-[#6366F1] mx-auto mb-6 rounded-full"></div>
          </motion.div>

          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-full p-1 shadow-md">
              <button
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  activeTab === "packages" 
                    ? "bg-gradient-to-r from-[#33C3F0] to-[#6366F1] text-white shadow-md" 
                    : "text-gray-600 hover:bg-gray-100"
                }`}
                onClick={() => setActiveTab("packages")}
              >
                {isEnglish ? "Packages" : "الباقات"}
              </button>
              <button
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  activeTab === "booking" 
                    ? "bg-gradient-to-r from-[#33C3F0] to-[#6366F1] text-white shadow-md" 
                    : "text-gray-600 hover:bg-gray-100"
                }`}
                onClick={() => {
                  setActiveTab("booking");
                  setTimeout(() => {
                    document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
              >
                {isEnglish ? "Book Now" : "احجز الآن"}
              </button>
            </div>
          </div>

          {activeTab === "packages" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {packages.map((pkg, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <PackageCard
                    package={pkg}
                    buttonText={isEnglish ? "Book Now" : "احجز الآن"}
                    onClick={() => {
                      setActiveTab("booking");
                      setTimeout(() => {
                        document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    }}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </div>
        
        <motion.div 
          id="booking-form" 
          className="max-w-4xl mx-auto mt-12 scroll-mt-20 bg-white p-8 rounded-2xl shadow-xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 font-tajawal mb-6 text-center">
            {isEnglish ? "Book Your Singapore Adventure" : "احجز مغامرتك في سنغافورة"}
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#33C3F0] to-[#6366F1] mx-auto mb-8 rounded-full"></div>
          <SingaporeBookingForm />
        </motion.div>
      </div>

      <div className="bg-gradient-to-b from-[#2c3e50] to-[#1a202c] text-white py-12 mt-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 font-tajawal">
            {isEnglish ? "Ready for an Unforgettable Singapore Experience?" : "هل أنت مستعد لتجربة لا تنسى في سنغافورة؟"}
          </h2>
          <p className="text-lg max-w-3xl mx-auto mb-8 text-gray-300 font-tajawal">
            {isEnglish 
              ? "Book your dream vacation today and discover why Singapore is one of the most exciting destinations in Asia."
              : "احجز عطلة أحلامك اليوم واكتشف لماذا تعتبر سنغافورة واحدة من أكثر الوجهات إثارة في آسيا."}
          </p>
          <button 
            onClick={() => document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-gradient-to-r from-[#33C3F0] to-[#6366F1] hover:from-[#2BB3E0] hover:to-[#5354E1] text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition duration-300 hover:scale-105"
          >
            {isEnglish ? "Book Now" : "احجز الآن"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SingaporePackages;
