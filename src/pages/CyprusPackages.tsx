
import { useContext, useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { PackagesGrid } from "@/components/packages2/PackagesGrid";
import { cyprusPackages } from "@/data/packages2/cyprusPackages";
import { motion } from "framer-motion";
import { HotelPackageBookingForm } from "@/components/hotels/HotelPackageBookingForm";
import { PackageDescription } from "@/components/hotels/PackageDescription";
import { PackageItem } from "@/data/packages2/types";
import { LanguageContext } from "../App";

const CyprusPackages = () => {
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
          backgroundImage: "url('/lovable-uploads/5566f456-32b6-4aa7-bb3e-51b0717d4c6f.png')",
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
              {isEnglish ? "Cyprus Vacation Packages" : "باقات عطلات قبرص"}
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto font-tajawal">
              {isEnglish
                ? "Discover the stunning Mediterranean island of Cyprus with our exclusive vacation packages"
                : "اكتشف جزيرة قبرص المتوسطية الخلابة مع باقات العطلات الحصرية لدينا"}
            </p>
          </motion.div>

          {/* Cyprus Information */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-12 text-white"
          >
            <h2 className="text-2xl font-bold mb-4 font-tajawal text-[#33C3F0]">
              {isEnglish ? "Cyprus Vacation Experience" : "تجربة عطلات قبرص"}
            </h2>
            <p className="mb-4 font-tajawal">
              {isEnglish
                ? "Cyprus offers a perfect blend of stunning beaches, rich history, and vibrant culture. Our packages include stays in Limassol, one of the most popular coastal cities, known for its beautiful beaches, historical sites, and modern amenities."
                : "توفر قبرص مزيجًا مثاليًا من الشواطئ المذهلة والتاريخ الغني والثقافة النابضة بالحياة. تتضمن باقاتنا إقامة في ليماسول، إحدى أشهر المدن الساحلية، المعروفة بشواطئها الجميلة ومواقعها التاريخية ومرافقها الحديثة."}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <div className="bg-white/5 p-4 rounded-lg">
                <h3 className="text-lg font-bold mb-2 font-tajawal text-[#33C3F0]">
                  {isEnglish ? "Luxury Accommodations" : "إقامة فاخرة"}
                </h3>
                <p className="font-tajawal">
                  {isEnglish
                    ? "Stay in 5-star hotels with exceptional amenities and services."
                    : "إقامة في فنادق 5 نجوم مع مرافق وخدمات استثنائية."}
                </p>
              </div>
              
              <div className="bg-white/5 p-4 rounded-lg">
                <h3 className="text-lg font-bold mb-2 font-tajawal text-[#33C3F0]">
                  {isEnglish ? "All-Inclusive Meals" : "جميع الوجبات شاملة"}
                </h3>
                <p className="font-tajawal">
                  {isEnglish
                    ? "Enjoy all meals throughout your stay, featuring local and international cuisine."
                    : "استمتع بجميع الوجبات طوال إقامتك، مع مأكولات محلية وعالمية."}
                </p>
              </div>
              
              <div className="bg-white/5 p-4 rounded-lg">
                <h3 className="text-lg font-bold mb-2 font-tajawal text-[#33C3F0]">
                  {isEnglish ? "Airport Transfers" : "تنقلات المطار"}
                </h3>
                <p className="font-tajawal">
                  {isEnglish
                    ? "Hassle-free pickup and drop-off services at the airport."
                    : "خدمات استقبال وتوديع مريحة في المطار."}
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
              {isEnglish ? "Our Cyprus Vacation Packages" : "باقات عطلاتنا في قبرص"}
            </h2>
            
            <PackagesGrid 
              packages={cyprusPackages} 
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
                  type="cyprus"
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

export default CyprusPackages;
