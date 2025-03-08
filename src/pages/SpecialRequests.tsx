
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { SpecialRequestForm } from "@/components/special-requests/SpecialRequestForm";

const SpecialRequests = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedProperty, setSelectedProperty] = useState<string>("");

  const properties = [
    {
      title: isEnglish ? "Marbella Villas - Spain" : "فلل ماربيا - اسبانيا",
      image: "/lovable-uploads/4f7512ab-42c9-45d0-8046-1fe5d738df07.png",
      description: isEnglish 
        ? "Luxury villas with private pools and stunning views"
        : "فلل فاخرة مع مسابح خاصة وإطلالات خلابة"
    },
    {
      title: isEnglish ? "Premium Resorts - Greece" : "منتجعات فاخرة - اليونان",
      image: "/lovable-uploads/311b0a2f-dbc3-46ef-a489-e6ccd17d6f28.png",
      description: isEnglish 
        ? "World-class resorts with exceptional services"
        : "منتجعات عالمية مع خدمات استثنائية"
    },
    {
      title: isEnglish ? "Country Houses - Giethoorn Netherlands" : "بيوت ريفية - جيثورن هولندا",
      image: "/lovable-uploads/a3b649fa-f61c-4c36-ad79-9fb367f1a3ab.png",
      description: isEnglish 
        ? "Authentic country houses surrounded by nature"
        : "بيوت ريفية أصيلة محاطة بالطبيعة"
    },
    {
      title: isEnglish ? "Zakopane Cottages - Poland" : "أكواخ زوكوباني - بولندا",
      image: "/lovable-uploads/a3e45b11-b443-4a4c-a19b-a9d2dfe5448b.png",
      description: isEnglish 
        ? "Charming cottages for a unique experience"
        : "أكواخ ساحرة لتجربة فريدة"
    }
  ];

  const handlePropertyClick = (title: string) => {
    setSelectedProperty(title);
    // Smooth scroll to the form
    const formElement = document.getElementById('booking-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="w-full h-[400px] relative overflow-hidden">
        <img 
          src="/lovable-uploads/4f7512ab-42c9-45d0-8046-1fe5d738df07.png"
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
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => handlePropertyClick(property.title)}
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
                <div className="mt-4 flex justify-end">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-accent text-white rounded-lg font-tajawal text-sm hover:bg-accent/90 transition-colors"
                  >
                    {isEnglish ? "Book Now" : "احجز الآن"}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div id="booking-form" className="mt-16">
          <h2 className="text-3xl font-bold text-center mb-8 font-tajawal text-primary">
            {isEnglish ? "Book Your Special Accommodation" : "احجز إقامتك الخاصة"}
          </h2>
          <SpecialRequestForm selectedProperty={selectedProperty} />
        </div>
      </main>
    </div>
  );
};

export default SpecialRequests;
