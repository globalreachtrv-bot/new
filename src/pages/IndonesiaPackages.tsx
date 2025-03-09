
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { PackageCard } from "@/components/home/PackageCard";
import { motion } from "framer-motion";
import { IndonesiaBookingForm } from "@/components/indonesia/booking-form/IndonesiaBookingForm";

const IndonesiaPackages = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedPackage, setSelectedPackage] = useState<{title: string, price: string} | null>(null);

  const packages = [
    {
      title: isEnglish ? "Package 1" : "باكج 1",
      description: isEnglish 
        ? "11 Nights and 12 Days\nJakarta - Bali - Punchak\nInternal Flights Included\nLuxury Resort\nPrivate Tours & Activities\nAll Transfers Included" 
        : `11 ليلة و12 يومًا\nفي جاكرتا - بالي - بونشاك\nشامل الطيران الداخلي\nمنتجع فاخر\nجولات ونشاطات خاصة\nجميع التنقلات مشمولة`,
      price: isEnglish ? "From $1,200" : "ابتداء من 9,915 ريال",
      image: "/lovable-uploads/74515925-0966-4196-9d4f-5fd74da5738a.png",
      packageTypeEn: "Jakarta - Bali - Punchak (Internal Flights Included)",
      packageTypeAr: "جاكرتا - بالي - بونشاك (شامل الطيران الداخلي)",
      priceValue: "9915"
    },
    {
      title: isEnglish ? "Java & Bali Adventure" : "باكج 2",
      description: isEnglish 
        ? "10 Days\nCultural Tours\nBeach Resort\nFull Board Package" 
        : `10 ليالي 11 يوم في بونشاك - باندونغ - جاكرتا\nاستمتع بجمال الطبيعة الخلابة\nرحلة لا تُنسى\nتمنحك الراحة والمتعة في آن واحد`,
      price: isEnglish ? "From $1,500" : "ابتداء من 5,950 ريال",
      image: "/lovable-uploads/27e06fe7-ae67-4c17-9b9a-3eb677955255.png",
      packageTypeEn: "Punchak - Bandung - Jakarta",
      packageTypeAr: "بونشاك - باندونغ - جاكرتا",
      priceValue: "5950"
    }
  ];

  const handlePackageSelect = (packageIndex: number) => {
    const selectedPkg = packages[packageIndex];
    setSelectedPackage({
      title: isEnglish ? selectedPkg.packageTypeEn : selectedPkg.packageTypeAr,
      price: selectedPkg.priceValue
    });
    
    const bookingSection = document.getElementById('booking-section');
    if (bookingSection) bookingSection.scrollIntoView({ behavior: 'smooth' });
  };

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
              onClick={() => handlePackageSelect(index)}
            />
          ))}
        </div>
        
        <div id="booking-section" className="max-w-4xl mx-auto">
          <IndonesiaBookingForm selectedPackage={selectedPackage} />
        </div>
      </main>
    </div>
  );
};

export default IndonesiaPackages;
