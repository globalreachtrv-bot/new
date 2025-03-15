
import { useContext } from "react";
import { LanguageContext } from "../../../App";
import { motion } from "framer-motion";
import { PackageDescription } from "@/components/hotels/PackageDescription";

interface Package {
  title: string;
  description: string;
  price: string;
  image: string;
}

export const PackageSection = ({ onBookNowClick }: { onBookNowClick: (pkg: Package) => void }) => {
  const { isEnglish } = useContext(LanguageContext);

  const packages = [
    {
      title: isEnglish ? "5 Days Package" : "باكج 5 أيام",
      description: isEnglish 
        ? "5 Days\nMercure Icon City Center Hotel\nBreakfast Included\nAirport Transfers\nCity Tours" 
        : "- 5 أيام\n- فندق ميركيور آيكون سيتي سنتر\n- شامل الإفطار\n- شامل الاستقبال و التوديع\n- شامل الجولات السياحية",
      price: isEnglish ? "From 3,000 ﷼" : "من 3,000 ﷼",
      image: "/lovable-uploads/19180e37-e7b7-496c-a358-04a1e2e8ff53.png"
    },
    {
      title: isEnglish ? "6 Days Package" : "باكج 6 أيام",
      description: isEnglish 
        ? "6 Days\nGrand Park City Hall Hotel\nBreakfast Included\nMeet and Greet\nSightseeing Included" 
        : "- ٦ أيام\n- فندق قاعة مدينة غراند بارك\n- إفطار مشمول\n- استقبال وترحيب\n- جولات سياحية مشمولة",
      price: isEnglish ? "From 4,500 ﷼" : "من 4,500 ﷼",
      image: "/lovable-uploads/3415b219-ff11-4128-b2cf-856967496f4f.png"
    },
    {
      title: isEnglish ? "8 Days Package" : "باكج 8 أيام",
      description: isEnglish 
        ? "8 Days\nNovotel Kitchener Hotel\nBreakfast Included\nMeet and Greet\nSightseeing Included" 
        : "- 8 أيام\n- فندق نوفوتيل كيتشنر\n- شامل الإفطار\n- شامل الاستقبال والتوديع\n- شامل الجولات السياحية",
      price: isEnglish ? "From 5,600 ﷼" : "من 5,600 ﷼",
      image: "/lovable-uploads/c1f54471-ff60-4308-83d4-6da484394928.png"
    }
  ];

  return (
    <div className="mb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-8"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-tajawal mb-4">
          {isEnglish ? "Our Singapore Packages" : "باقاتنا إلى سنغافورة"}
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-[#33C3F0] to-[#6366F1] mx-auto mb-6 rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {packages.map((pkg, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1">
              <div className="h-48 overflow-hidden">
                <img 
                  src={pkg.image} 
                  alt={pkg.title} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2 font-tajawal">{pkg.title}</h3>
                
                <div className="mb-4">
                  <PackageDescription 
                    descriptionLines={pkg.description.split('\n')}
                    type="singapore"
                  />
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-[#33C3F0] font-tajawal">{pkg.price}</span>
                  <button 
                    onClick={() => onBookNowClick(pkg)}
                    className="bg-gradient-to-r from-[#33C3F0] to-[#6366F1] text-white px-4 py-2 rounded-full font-medium transition-all duration-300 hover:shadow-lg transform hover:scale-105 font-tajawal"
                  >
                    {isEnglish ? "Book Now" : "احجز الآن"}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
