
import { useContext, useState, useRef, useEffect, useMemo } from "react";
import { Layout } from "@/components/layout/Layout";
import { LanguageContext } from "@/App";
import { motion } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";
import { packagesData, PackageItem } from "@/data/packages2/index";
import { Packages2BookingForm } from "@/components/packages2/Packages2BookingForm";
import { toast } from "react-hot-toast";
import { usePackageSearch } from "@/hooks/usePackageSearch";
import { SimplePackagesGrid } from "@/components/packages2/SimplePackagesGrid";

const Packages = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedPackage, setSelectedPackage] = useState<PackageItem | null>(null);
  const bookingFormRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  
  // Filter out Bosnia packages
  const packagesWithoutBosnia = useMemo(() => {
    return packagesData.filter(pkg => !pkg.title.includes("باكج البوسنة"));
  }, [packagesData]);
  
  // إضافة خاصية البحث عن الباقات (using the filtered packages)
  const { searchQuery, setSearchQuery, filteredPackages } = usePackageSearch(packagesWithoutBosnia);
  
  console.log("Packages page loaded, total packages:", packagesData.length);
  console.log("Packages without Bosnia:", packagesWithoutBosnia.length);
  console.log("Filtered packages count:", filteredPackages.length);
  
  useEffect(() => {
    const greecePackage = packagesData.find(pkg => 
      pkg.title === "باكج اليونان" || 
      (pkg.destinations && pkg.destinations.some(d => d.includes("اليونان")))
    );
    
    if (greecePackage) {
      console.log("Greece package found:", greecePackage.title);
      setSelectedPackage(greecePackage);
      toast.success("تم العثور على باكج اليونان");
      setTimeout(() => {
        if (bookingFormRef.current) {
          bookingFormRef.current.scrollIntoView({
            behavior: 'smooth'
          });
        }
      }, 800);
    } else {
      console.log("No Greece package found");
    }
  }, []);

  // تحقق من وجود باقات السفاري
  useEffect(() => {
    const tanzaniaPackage = packagesData.find(pkg => pkg.title === "باكج تنزانيا سفاري");
    const kenyaPackage = packagesData.find(pkg => pkg.title === "باكج كينيا سفاري");
    const southAfricaPackage = packagesData.find(pkg => pkg.title === "باكج جنوب افريقيا");
    
    console.log("Tanzania package found:", !!tanzaniaPackage);
    console.log("Kenya package found:", !!kenyaPackage);
    console.log("South Africa package found:", !!southAfricaPackage);
  }, []);
  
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
          {/* Packages Header Section */}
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
          
          {/* عرض جميع البطاقات في شبكة واحدة */}
          <SimplePackagesGrid 
            packages={filteredPackages} 
            onPackageSelect={handlePackageSelect}
            selectedPackage={selectedPackage} 
            highlightedPackageTitle="باكج اليونان"
          />
          
          <div ref={bookingFormRef} className={`${isMobile ? 'mt-8' : 'mt-20'}`}>
            <Packages2BookingForm selectedPackage={selectedPackage} />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Packages;
