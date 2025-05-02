
import { useContext, useState, useRef, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { LanguageContext } from "@/App";
import { motion } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";
import { PackagesGrid } from "@/components/packages2/PackagesGrid";
import { packagesData, PackageItem } from "@/data/packages2/index";
import { Packages2BookingForm } from "@/components/packages2/Packages2BookingForm";
import { toast } from "react-hot-toast";
import { usePackageSearch } from "@/hooks/usePackageSearch";
import { Search } from "lucide-react";

const Packages = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedPackage, setSelectedPackage] = useState<PackageItem | null>(null);
  const bookingFormRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  
  // إضافة خاصية البحث عن الباقات
  const { searchQuery, setSearchQuery, filteredPackages } = usePackageSearch(packagesData);
  
  console.log("Packages page loaded, total packages:", packagesData.length);
  console.log("Filtered packages count:", filteredPackages.length);
  
  // البحث عن باقات معينة وتمييزها
  useEffect(() => {
    // البحث عن باقة البوسنة
    const bosniaPackage = packagesData.find(pkg => 
      pkg.title.includes("باكج البوسنة")
    );
    
    // البحث عن باقة أمريكا
    const americaPackage = packagesData.find(pkg => 
      pkg.title === "باكج امريكا"
    );
    
    // البحث عن باقة نيويورك أمريكا
    const newYorkPackage = packagesData.find(pkg => 
      pkg.title === "باكج نيويورك امريكا"
    );
    
    console.log("Bosnia package found:", !!bosniaPackage);
    console.log("America package found:", !!americaPackage);
    console.log("New York package found:", !!newYorkPackage);
    
    // إظهار رسالة للمستخدم عن الباقات الموجودة
    if (bosniaPackage || americaPackage || newYorkPackage) {
      toast.success("تم تحميل باقات البوسنة وأمريكا");
    }
  }, []);

  const handlePackageSelect = (pkg: PackageItem) => {
    setSelectedPackage(pkg);
    // التمرير إلى نموذج الحجز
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
          
          {/* إضافة حقل البحث */}
          <div className="mb-8 max-w-md mx-auto">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isEnglish ? "Search packages..." : "ابحث عن باقة..."}
                className="w-full py-3 px-5 pr-12 rounded-full bg-white/10 backdrop-blur-sm text-white placeholder-white/60 border border-white/20 focus:border-[#33C3F0] focus:ring-2 focus:ring-[#33C3F0]/30 transition-all outline-none"
              />
              <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60 h-5 w-5" />
            </div>
          </div>
          
          <PackagesGrid 
            packages={filteredPackages} 
            onPackageSelect={handlePackageSelect}
            selectedPackage={selectedPackage}
            highlightedPackageTitle="باكج البوسنة"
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
