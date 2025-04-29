
import { useContext, useState, useRef, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { LanguageContext } from "@/App";
import { motion } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";
import { PackagesGrid } from "@/components/packages2/PackagesGrid";
import { packagesData, PackageItem } from "@/data/packages2/index";
import { Packages2BookingForm } from "@/components/packages2/Packages2BookingForm";
import { useToast } from "@/components/ui/use-toast";

const Packages = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedPackage, setSelectedPackage] = useState<PackageItem | null>(null);
  const [availablePackages, setAvailablePackages] = useState<PackageItem[]>([]);
  const bookingFormRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  const { toast } = useToast();
  
  useEffect(() => {
    // Filter out any potential undefined or null packages
    const validPackages = packagesData.filter(pkg => pkg && pkg.id);
    setAvailablePackages(validPackages);
    
    console.log(`Loaded ${validPackages.length} valid packages`);
    
    // Show toast if available packages differ from raw data
    if (validPackages.length !== packagesData.length) {
      toast({
        title: isEnglish ? "Notice" : "تنبيه",
        description: isEnglish 
          ? "Some package data could not be loaded" 
          : "تعذر تحميل بعض بيانات الباقات",
        variant: "default"
      });
    }
  }, [isEnglish, toast]);
  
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
          {/* Packages Grid Section */}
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
          
          <PackagesGrid packages={availablePackages} onPackageSelect={handlePackageSelect} />
          
          <div ref={bookingFormRef} className={`${isMobile ? 'mt-8' : 'mt-20'}`}>
            <Packages2BookingForm selectedPackage={selectedPackage} />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Packages;
