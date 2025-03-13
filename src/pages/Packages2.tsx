
import { Layout } from "@/components/layout/Layout";
import { PackagesGrid } from "@/components/packages2/PackagesGrid";
import { packagesData } from "@/data/packages2Content";
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { motion } from "framer-motion";

const Packages2 = () => {
  const { isEnglish } = useContext(LanguageContext);
  
  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-[#1A1F2C] to-[#2d3748] text-white">
        <div className="container mx-auto px-4 py-16">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold font-tajawal mb-4">
              {isEnglish ? "Various Packages" : "باقات متنوعة"}
            </h1>
            <div className="w-24 h-1 bg-[#33C3F0] mx-auto"></div>
            <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
              {isEnglish 
                ? "Discover our exclusive travel packages to the most beautiful destinations around the world"
                : "اكتشف باقاتنا السياحية الحصرية إلى أجمل الوجهات حول العالم"}
            </p>
          </motion.div>
          
          <PackagesGrid packages={packagesData} />
        </div>
      </div>
    </Layout>
  );
};

export default Packages2;
