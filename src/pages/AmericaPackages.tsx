
import { Layout } from "@/components/layout/Layout";
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { motion } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";
import { americaPackages } from "@/data/packages2/americaPackages";
import { PackagesGrid } from "@/components/packages2/PackagesGrid";
import { Packages2BookingForm } from "@/components/packages2/Packages2BookingForm";
import { PackageItem } from "@/data/packages2/index";
import { useState, useRef } from "react";

const AmericaPackages = () => {
  const { isEnglish } = useContext(LanguageContext);
  const isMobile = useIsMobile();
  const [selectedPackage, setSelectedPackage] = useState<PackageItem | null>(null);
  const bookingFormRef = useRef<HTMLDivElement>(null);
  
  const handlePackageSelect = (pkg: PackageItem) => {
    setSelectedPackage(pkg);
    // Scroll to booking form
    if (bookingFormRef.current) {
      bookingFormRef.current.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-[#1A1F2C] to-[#2d3748] text-white">
        <div className={`container mx-auto px-4 ${isMobile ? 'py-6' : 'py-16'}`}>
          {/* Hero Section */}
          <motion.div 
            initial={{opacity: 0, y: -20}} 
            animate={{opacity: 1, y: 0}} 
            transition={{duration: 0.5}} 
            className="text-center mb-12"
          >
            <h1 className={`text-4xl font-bold font-tajawal mb-4 ${isMobile ? 'my-6 text-3xl' : 'my-[61px]'}`}>
              {isEnglish ? "United States Packages" : "باقات أمريكا"}
            </h1>
            <div className="w-24 h-1 bg-[#33C3F0] mx-auto"></div>
            <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
              {isEnglish 
                ? "Explore the most exciting destinations in the United States with our exclusive travel packages"
                : "اكتشف أكثر الوجهات إثارة في الولايات المتحدة الأمريكية مع باقاتنا السياحية الحصرية"}
            </p>
          </motion.div>
          
          {/* Packages Grid */}
          <PackagesGrid packages={americaPackages} onPackageSelect={handlePackageSelect} />
          
          {/* Booking Form */}
          <div ref={bookingFormRef} className={`${isMobile ? 'mt-8' : 'mt-20'}`}>
            <Packages2BookingForm selectedPackage={selectedPackage} />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AmericaPackages;
