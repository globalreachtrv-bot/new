
import { Layout } from "@/components/layout/Layout";
import { PackagesGrid } from "@/components/packages2/PackagesGrid";
import { packages, PackageItem } from "@/data/packages2/index";
import { useContext, useState, useRef, useEffect } from "react";
import { LanguageContext } from "@/App";
import { motion } from "framer-motion";
import { Packages2BookingForm } from "@/components/packages2/Packages2BookingForm";
import { useIsMobile } from "@/hooks/use-mobile";

const Packages = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedPackage, setSelectedPackage] = useState<PackageItem | null>(null);
  const bookingFormRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  const [displayPackages, setDisplayPackages] = useState<PackageItem[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    try {
      console.log("Loading packages...");
      console.log("Total packages available:", packages.length);
      
      // Log all the package titles to debug
      const allTitles = packages.map(pkg => pkg.title);
      console.log("Package titles:", allTitles);
      
      // Log all destinations to help debugging
      const allDestinations = Array.from(new Set(
        packages.flatMap(pkg => pkg.destinations || [])
      ));
      console.log("Available destinations:", allDestinations);
      
      // Sort packages by Arabic title
      const sortedPackages = [...packages].sort((a, b) => 
        a.title.localeCompare(b.title, 'ar')
      );
      
      // Log the number of unique packages after filtering
      const uniqueIds = new Set(sortedPackages.map(pkg => pkg.id));
      console.log("Unique packages filtered:", uniqueIds.size);
      
      setDisplayPackages(sortedPackages);
      
    } catch (error) {
      console.error("Error loading packages:", error);
    } finally {
      setLoading(false);
    }
  }, []);
  
  const handlePackageSelect = (pkg: PackageItem) => {
    setSelectedPackage(pkg);
    console.log("Selected package:", pkg.title);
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
          <motion.div 
            initial={{opacity: 0, y: -20}} 
            animate={{opacity: 1, y: 0}} 
            transition={{duration: 0.5}} 
            className="text-center mb-8 md:mb-12"
          >
            <h1 className={`text-4xl font-bold font-tajawal mb-4 ${isMobile ? 'text-3xl my-6' : 'my-[61px]'}`}>
              {isEnglish ? "Various Packages" : "باقات متنوعة"}
            </h1>
            <div className="w-24 h-1 bg-[#33C3F0] mx-auto"></div>
            <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
              {isEnglish 
                ? "Discover our exclusive travel packages to the most beautiful destinations around the world" 
                : "اكتشف باقاتنا السياحية الحصرية إلى أجمل الوجهات حول العالم"
              }
            </p>
          </motion.div>
          
          {loading ? (
            <div className="text-center py-16">
              <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-[#33C3F0] border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" role="status">
                <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
                  {isEnglish ? "Loading..." : "جاري التحميل..."}
                </span>
              </div>
              <p className="mt-4 text-gray-300">
                {isEnglish ? "Loading packages..." : "جاري تحميل الباقات..."}
              </p>
            </div>
          ) : displayPackages.length > 0 ? (
            <PackagesGrid packages={displayPackages} onPackageSelect={handlePackageSelect} />
          ) : (
            <div className="text-center py-16">
              <p className="text-lg text-gray-300">
                {isEnglish ? "No packages available" : "لا توجد باقات متاحة حالياً"}
              </p>
            </div>
          )}
          
          <div ref={bookingFormRef} className={`${isMobile ? 'mt-8' : 'mt-20'}`}>
            <Packages2BookingForm selectedPackage={selectedPackage} />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Packages;
