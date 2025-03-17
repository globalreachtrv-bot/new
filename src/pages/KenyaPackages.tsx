
import { useContext, useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { PackagesGrid } from "@/components/packages2/PackagesGrid";
import { kenyaPackages } from "@/data/packages2/kenyaPackages";
import { motion } from "framer-motion";
import { HotelPackageBookingForm } from "@/components/hotels/HotelPackageBookingForm";
import { PackageDescription } from "@/components/hotels/PackageDescription";
import { PackageItem } from "@/data/packages2/types";
import { LanguageContext } from "../App";

const KenyaPackages = () => {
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
          backgroundImage: "url('/lovable-uploads/2644c3e0-1a2d-48cf-bc21-3c76d6bd26ad.png')",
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
              {isEnglish ? "Kenya Safari Packages" : "باقات سفاري كينيا"}
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto font-tajawal">
              {isEnglish
                ? "Experience the breathtaking wildlife and stunning landscapes of Kenya with our exclusive safari packages"
                : "استكشف الحياة البرية المذهلة والمناظر الطبيعية الخلابة في كينيا مع باقات السفاري الحصرية لدينا"}
            </p>
          </motion.div>

          {/* Safari Information */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-12 text-white"
          >
            <h2 className="text-2xl font-bold mb-4 font-tajawal text-[#33C3F0]">
              {isEnglish ? "Kenya Safari Experience" : "تجربة سفاري كينيا"}
            </h2>
            <p className="mb-4 font-tajawal">
              {isEnglish
                ? "Kenya is renowned for its diverse wildlife and stunning landscapes, making it a premier safari destination. Our packages include visits to iconic locations such as Masai Mara, Lake Nakuru, and Amboseli, where you'll have the opportunity to witness the Big Five and experience authentic African culture."
                : "تشتهر كينيا بتنوع الحياة البرية والمناظر الطبيعية الخلابة، مما يجعلها وجهة سفاري متميزة. تشمل باقاتنا زيارات إلى مواقع مشهورة مثل ماساي مارا وبحيرة ناكورو وأمبوسيلي، حيث ستتاح لك فرصة مشاهدة الحيوانات الخمسة الكبرى وتجربة الثقافة الأفريقية الأصيلة."}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <div className="bg-white/5 p-4 rounded-lg">
                <h3 className="text-lg font-bold mb-2 font-tajawal text-[#33C3F0]">
                  {isEnglish ? "Professional Guides" : "مرشدون محترفون"}
                </h3>
                <p className="font-tajawal">
                  {isEnglish
                    ? "Expert local guides with extensive knowledge of wildlife and terrain."
                    : "مرشدون محليون خبراء بمعرفة واسعة بالحياة البرية والتضاريس."}
                </p>
              </div>
              
              <div className="bg-white/5 p-4 rounded-lg">
                <h3 className="text-lg font-bold mb-2 font-tajawal text-[#33C3F0]">
                  {isEnglish ? "Comfortable Accommodations" : "إقامة مريحة"}
                </h3>
                <p className="font-tajawal">
                  {isEnglish
                    ? "Stay in 4-star hotels and luxury camps with authentic African ambiance."
                    : "إقامة في فنادق 4 نجوم ومخيمات فاخرة مع أجواء أفريقية أصيلة."}
                </p>
              </div>
              
              <div className="bg-white/5 p-4 rounded-lg">
                <h3 className="text-lg font-bold mb-2 font-tajawal text-[#33C3F0]">
                  {isEnglish ? "Safari Adventures" : "مغامرات السفاري"}
                </h3>
                <p className="font-tajawal">
                  {isEnglish
                    ? "Daily game drives in well-maintained 4x4 vehicles with experienced drivers."
                    : "جولات يومية في السفاري بسيارات دفع رباعي بصحبة سائقين ذوي خبرة."}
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
              {isEnglish ? "Our Kenya Safari Packages" : "باقات سفاري كينيا لدينا"}
            </h2>
            
            <PackagesGrid 
              packages={kenyaPackages} 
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
                  type="kenya"
                />
              </div>
              
              <HotelPackageBookingForm
                selectedPackage={{
                  title: selectedPackage.title,
                  price: selectedPackage.price
                }}
                packageType="africa"
              />
            </motion.div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default KenyaPackages;
