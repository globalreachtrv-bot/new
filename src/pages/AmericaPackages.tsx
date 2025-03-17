
import { useContext, useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { PackagesGrid } from "@/components/packages2/PackagesGrid";
import { americaPackages } from "@/data/packages2/americaPackages";
import { motion } from "framer-motion";
import { HotelPackageBookingForm } from "@/components/hotels/HotelPackageBookingForm";
import { PackageDescription } from "@/components/hotels/PackageDescription";
import { PackageItem } from "@/data/packages2/types";
import { LanguageContext } from "../App";

const AmericaPackages = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedPackage, setSelectedPackage] = useState<PackageItem | null>(null);

  const handlePackageSelect = (pkg: PackageItem) => {
    setSelectedPackage(pkg);
    // Scroll to booking form
    setTimeout(() => {
      document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-black/80 via-black/60 to-black/80"
        style={{
          backgroundImage: "url('/lovable-uploads/23c06fc9-77ef-4079-be54-273b956a5d5a.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          backgroundBlendMode: 'overlay'
        }}>

        <div className="container mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white font-tajawal mb-4">
              {isEnglish ? "America Vacation Packages" : "باقات عطلات أمريكا"}
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto font-tajawal">
              {isEnglish
                ? "Discover the incredible cities of the United States with our exclusive vacation packages"
                : "اكتشف المدن الرائعة في الولايات المتحدة مع باقات العطلات الحصرية لدينا"}
            </p>
          </motion.div>

          {/* America Information */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-12 text-white"
          >
            <h2 className="text-2xl font-bold mb-4 font-tajawal text-[#33C3F0]">
              {isEnglish ? "USA Vacation Experience" : "تجربة عطلات أمريكا"}
            </h2>
            <p className="mb-4 font-tajawal">
              {isEnglish
                ? "Experience the grandeur of the United States with our comprehensive tour packages covering New York, Orlando, and Miami. From the bustling streets of Manhattan to the magical theme parks of Orlando and the sunny beaches of Miami, discover America's diverse attractions."
                : "استمتع بروعة الولايات المتحدة مع باقاتنا السياحية الشاملة التي تغطي نيويورك وأورلاندو وميامي. من شوارع مانهاتن المزدحمة إلى الحدائق الترفيهية السحرية في أورلاندو والشواطئ المشمسة في ميامي، اكتشف مناطق الجذب المتنوعة في أمريكا."}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <div className="bg-white/5 p-4 rounded-lg">
                <h3 className="text-lg font-bold mb-2 font-tajawal text-[#33C3F0]">
                  {isEnglish ? "New York City" : "مدينة نيويورك"}
                </h3>
                <p className="font-tajawal">
                  {isEnglish
                    ? "Experience the iconic skyline, Central Park, and world-class museums."
                    : "استمتع بأفق المدينة الأيقوني، وسنترال بارك، والمتاحف العالمية."}
                </p>
              </div>
              
              <div className="bg-white/5 p-4 rounded-lg">
                <h3 className="text-lg font-bold mb-2 font-tajawal text-[#33C3F0]">
                  {isEnglish ? "Orlando Theme Parks" : "الحدائق الترفيهية في أورلاندو"}
                </h3>
                <p className="font-tajawal">
                  {isEnglish
                    ? "Visit Disney World and Universal Studios for unforgettable experiences."
                    : "زيارة عالم ديزني ويونيفرسال ستوديوز للحصول على تجارب لا تُنسى."}
                </p>
              </div>
              
              <div className="bg-white/5 p-4 rounded-lg">
                <h3 className="text-lg font-bold mb-2 font-tajawal text-[#33C3F0]">
                  {isEnglish ? "Miami Beaches" : "شواطئ ميامي"}
                </h3>
                <p className="font-tajawal">
                  {isEnglish
                    ? "Relax on South Beach and experience vibrant nightlife and culture."
                    : "استرخ على شاطئ ساوث بيتش واستمتع بالحياة الليلية والثقافة النابضة بالحياة."}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold mb-8 text-white text-center font-tajawal">
              {isEnglish ? "Our America Vacation Packages" : "باقات عطلاتنا في أمريكا"}
            </h2>
            
            <PackagesGrid 
              packages={americaPackages} 
              onPackageSelect={handlePackageSelect}
            />
          </motion.div>

          {selectedPackage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="mt-16 pt-10 border-t border-white/20"
              id="booking-form"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-8">
                <h2 className="text-2xl font-bold mb-4 text-white font-tajawal">
                  {isEnglish ? "Selected Package Details" : "تفاصيل الباقة المختارة"}
                </h2>
                
                <h3 className="text-xl font-semibold text-[#33C3F0] mb-4 font-tajawal">
                  {selectedPackage.title}
                </h3>
                
                <PackageDescription 
                  descriptionLines={selectedPackage.description} 
                  type="america"
                />
              </div>
              
              <HotelPackageBookingForm
                selectedPackage={{
                  title: selectedPackage.title,
                  price: selectedPackage.price
                }}
              />
            </motion.div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default AmericaPackages;
