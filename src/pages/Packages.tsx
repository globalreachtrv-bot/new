
import { useContext, useState, useRef } from "react";
import { Layout } from "@/components/layout/Layout";
import { LanguageContext } from "@/App";
import { motion } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";
import { PackagesGrid } from "@/components/packages2/PackagesGrid";
import { packagesData } from "@/data/packages2Content";
import { PackageItem } from "@/data/packages2Content";
import { Packages2BookingForm } from "@/components/packages2/Packages2BookingForm";
import { DestinationsChart } from "@/components/hotels/DestinationsChart";
import { DealsGrid } from "@/components/hotels/DealsGrid";
import { hotelsContent } from "@/data/hotelsContent";
import { HotelPackageBookingForm } from "@/components/hotels/HotelPackageBookingForm";

const Packages = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedPackage, setSelectedPackage] = useState<PackageItem | null>(null);
  const [selectedHotelPackage, setSelectedHotelPackage] = useState<{ title: string; price: string } | null>(null);
  const bookingFormRef = useRef<HTMLDivElement>(null);
  const hotelBookingFormRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  
  const currentLang = isEnglish ? 'en' : 'ar';
  const text = hotelsContent[currentLang];
  
  const handlePackageSelect = (pkg: PackageItem) => {
    setSelectedPackage(pkg);
    // Scroll to booking form
    if (bookingFormRef.current) {
      bookingFormRef.current.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  
  const handleDealClick = (title: string) => {
    if (title.includes("London") || title.includes("لندن")) {
      window.location.href = '/london-tour';
    }
  };

  const handleBookNow = (deal: { title: string; price: string }) => {
    setSelectedHotelPackage(deal);
    
    // Scroll to hotel booking form
    setTimeout(() => {
      if (hotelBookingFormRef.current) {
        hotelBookingFormRef.current.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };
  
  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-[#1A1F2C] to-[#2d3748] text-white">
        <div className={`container mx-auto px-4 ${isMobile ? 'py-6' : 'py-16'}`}>
          {/* First section - Packages Grid */}
          <motion.div 
            initial={{opacity: 0, y: -20}} 
            animate={{opacity: 1, y: 0}} 
            transition={{duration: 0.5}} 
            className="text-center mb-12"
          >
            <h1 className={`text-4xl font-bold font-tajawal mb-4 ${isMobile ? 'my-6 text-3xl' : 'my-[61px]'}`}>
              {isEnglish ? "Various Packages" : "باقات متنوعة"}
            </h1>
            <div className="w-24 h-1 bg-[#33C3F0] mx-auto"></div>
            <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
              {isEnglish ? "Discover our exclusive travel packages to the most beautiful destinations around the world" : "اكتشف باقاتنا السياحية الحصرية إلى أجمل الوجهات حول العالم"}
            </p>
          </motion.div>
          
          <PackagesGrid packages={packagesData} onPackageSelect={handlePackageSelect} />
          
          <div ref={bookingFormRef} className={`${isMobile ? 'mt-8' : 'mt-20'}`}>
            <Packages2BookingForm selectedPackage={selectedPackage} />
          </div>

          {/* Second section - Hotel Packages */}
          <motion.div 
            initial={{opacity: 0, y: 20}} 
            animate={{opacity: 1, y: 0}} 
            transition={{duration: 0.5, delay: 0.3}} 
            className="text-center mt-24 mb-12"
          >
            <h2 className={`text-4xl font-bold font-tajawal mb-4 ${isMobile ? 'my-6 text-3xl' : 'my-[61px]'}`}>
              {text.title}
            </h2>
            <div className="w-24 h-1 bg-[#33C3F0] mx-auto"></div>
            <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
              {text.subtitle}
            </p>
          </motion.div>
          
          <DestinationsChart title={text.chartTitle} />
          
          <DealsGrid 
            deals={text.deals} 
            onDealClick={handleDealClick} 
            onBookNow={handleBookNow} 
            showSaleLabels={true}
          />
          
          <div ref={hotelBookingFormRef} id="booking-form" className="max-w-3xl mx-auto mt-16">
            <h2 className="text-3xl font-bold text-center mb-8 font-tajawal text-white">
              {isEnglish ? "Book Your Package" : "احجز باكج السفر الخاص بك"}
            </h2>
            <HotelPackageBookingForm selectedPackage={selectedHotelPackage} />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Packages;
