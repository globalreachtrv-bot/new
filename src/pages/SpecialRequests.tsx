
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../App";

const SpecialRequests = () => {
  const { isEnglish } = useContext(LanguageContext);

  const properties = [
    {
      title: isEnglish ? "Marbella Villas" : "فلل ماربيا",
      image: "/lovable-uploads/e67d772c-6261-43b4-aaf8-ba5caaea2a73.png",
      description: isEnglish 
        ? "Luxury villas with private pools and stunning views"
        : "فلل فاخرة مع مسابح خاصة وإطلالات خلابة"
    },
    {
      title: isEnglish ? "Premium Resorts" : "منتجعات فاخرة",
      image: "/lovable-uploads/e4ad6768-ca93-4b09-a6e6-7950a0f773b3.png",
      description: isEnglish 
        ? "World-class resorts with exceptional services"
        : "منتجعات عالمية مع خدمات استثنائية"
    },
    {
      title: isEnglish ? "Country Houses" : "بيوت ريفية",
      image: "/lovable-uploads/2ae14975-bdfd-4df9-9eba-38d92ecb15b1.png",
      description: isEnglish 
        ? "Authentic country houses surrounded by nature"
        : "بيوت ريفية أصيلة محاطة بالطبيعة"
    },
    {
      title: isEnglish ? "Cozy Cottages" : "أكواخ دافئة",
      image: "/lovable-uploads/e52fd395-0a47-46cb-bf81-9c2d1234512c.png",
      description: isEnglish 
        ? "Charming cottages for a unique experience"
        : "أكواخ ساحرة لتجربة فريدة"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="w-full h-[400px] relative overflow-hidden">
        <img 
          src="/lovable-uploads/e67d772c-6261-43b4-aaf8-ba5caaea2a73.png"
          alt="Special Requests Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white font-tajawal mb-4">
              {isEnglish ? "Special Requests" : "طلبات خاصة"}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-tajawal">
              {isEnglish 
                ? "Exclusive accommodations for unique experiences" 
                : "إقامات حصرية لتجارب فريدة"}
            </p>
          </motion.div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {properties.map((property, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-900 font-tajawal mb-2">
                  {property.title}
                </h3>
                <p className="text-gray-600 font-tajawal text-sm">
                  {property.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default SpecialRequests;
