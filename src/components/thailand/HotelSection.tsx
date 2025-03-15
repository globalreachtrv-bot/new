
import { useState } from "react";
import { motion } from "framer-motion";

interface Hotel {
  title: string;
  stars: number;
  description: string;
  price: string;
  images: string[];
}

interface HotelSectionProps {
  title: string;
  hotels: Hotel[];
  isEnglish: boolean;
}

export const HotelSection = ({ title, hotels, isEnglish }: HotelSectionProps) => {
  const [activeTab, setActiveTab] = useState(0);
  
  return (
    <motion.div 
      className="my-16"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
    >
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-white mb-3">{title}</h2>
        <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-[#33C3F0] mx-auto rounded-full"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {hotels.map((hotel, index) => (
          <motion.div
            key={index}
            className={`bg-white/10 backdrop-blur-md rounded-xl overflow-hidden border border-white/10 hover:shadow-2xl transition-all duration-300 cursor-pointer ${activeTab === index ? 'ring-2 ring-green-400' : ''}`}
            onClick={() => setActiveTab(index)}
            whileHover={{ y: -10 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <div className="h-48 overflow-hidden">
              <img 
                src={hotel.images[0]} 
                alt={hotel.title} 
                className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="p-6 text-white">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold">{hotel.title}</h3>
                <div className="flex">
                  {[...Array(hotel.stars)].map((_, i) => (
                    <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
              <p className="text-green-400 font-bold text-lg mb-4">{hotel.price}</p>
              <p className="text-white/80 text-sm whitespace-pre-line">{hotel.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
      
      <motion.div 
        className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        viewport={{ once: true }}
      >
        {hotels[activeTab] && (
          <div className={`flex flex-col lg:flex-row gap-8 ${isEnglish ? '' : 'lg:flex-row-reverse text-right'}`}>
            <div className="lg:w-1/2">
              <h3 className="text-2xl font-bold text-white mb-3">{hotels[activeTab].title}</h3>
              <p className="text-green-400 font-bold text-xl mb-4">{hotels[activeTab].price}</p>
              <p className="text-white/80 whitespace-pre-line">{hotels[activeTab].description}</p>
            </div>
            <div className="lg:w-1/2">
              <img 
                src={hotels[activeTab].images[0]} 
                alt={hotels[activeTab].title}
                className="w-full h-80 object-cover rounded-xl"
              />
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};
