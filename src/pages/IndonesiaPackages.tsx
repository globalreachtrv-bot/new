
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { PackageCard } from "@/components/home/PackageCard";
import { motion } from "framer-motion";
import { IndonesiaBookingForm } from "@/components/indonesia/booking-form/IndonesiaBookingForm";

const IndonesiaPackages = () => {
  const { isEnglish } = useContext(LanguageContext);

  const packages = [
    {
      title: isEnglish ? "Mona More Package" : "باكج مونا مور",
      description: isEnglish 
        ? "11 Nights and 12 Days\nJakarta - Bali - Punchak\nInternal Flights Included\nLuxury Resort\nPrivate Tours & Activities\nAll Transfers Included" 
        : `11 ليلة و12 يومًا\nفي <span class="text-[#ea384c] font-bold">جاكرتا - بالي - بونشاك</span>\nشامل الطيران الداخلي\nمنتجع فاخر\nجولات ونشاطات خاصة\nجميع التنقلات مشمولة`,
      price: isEnglish ? "From $1,200" : "ابتداء من 9,915 ريال",
      image: "/lovable-uploads/74515925-0966-4196-9d4f-5fd74da5738a.png"
    },
    {
      title: isEnglish ? "Java & Bali Adventure" : "باكج ارض الاحلام",
      description: isEnglish 
        ? "10 Days\nCultural Tours\nBeach Resort\nFull Board Package" 
        : `10 ليالي 11 يوم في <span class="text-[#ea384c] font-bold">بونشاك - باندونغ - جاكرتا</span>\nاستمتع بجمال الطبيعة الخلابة\nرحلة لا تُنسى\nتمنحك الراحة والمتعة في آن واحد`,
      price: isEnglish ? "From $1,500" : "ابتداء من 5,950 ريال",
      image: "/lovable-uploads/27e06fe7-ae67-4c17-9b9a-3eb677955255.png"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="w-full h-[300px] relative overflow-hidden">
        <img 
          src={packages[0].image}
          alt="Indonesia Packages Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white font-tajawal mb-4">
              {isEnglish ? "Indonesia Packages" : "باقات إندونيسيا"}
            </h1>
            <p className="text-xl text-white/90 font-tajawal">
              {isEnglish 
                ? "Discover the magic of Indonesia" 
                : "اكتشف سحر إندونيسيا"}
            </p>
          </motion.div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          {packages.map((pkg, index) => (
            <PackageCard
              key={index}
              package={pkg}
              buttonText={isEnglish ? "Book Now" : "احجز الآن"}
              onClick={() => {
                const bookingSection = document.getElementById('booking-section');
                if (bookingSection) bookingSection.scrollIntoView({ behavior: 'smooth' });
              }}
            />
          ))}
        </div>
        
        <div id="booking-section" className="max-w-4xl mx-auto">
          <IndonesiaBookingForm />
        </div>
      </main>
    </div>
  );
};

export default IndonesiaPackages;
