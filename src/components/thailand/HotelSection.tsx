
import { useState } from "react";
import { motion } from "framer-motion";
import { PackageCard } from "../home/PackageCard"; 

interface Hotel {
  title: string;
  description: string;
  price?: string;
  images: string[];
  stars?: number;
}

interface HotelSectionProps {
  title: string;
  hotels: Hotel[];
  isEnglish: boolean;
  onBookNow?: (hotel: Hotel) => void;
}

export const HotelSection = ({ title, hotels, isEnglish, onBookNow }: HotelSectionProps) => {
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);

  const handleHotelClick = (hotel: Hotel) => {
    setSelectedHotel(hotel);
  };

  const handlePackageClick = (hotel: Hotel) => {
    // If onBookNow is provided, call it
    if (onBookNow) {
      onBookNow(hotel);
    }
  };

  return (
    <section className="py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl font-bold text-white mb-4">{title}</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-green-400 to-[#33C3F0] mx-auto rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {hotels.map((hotel, index) => (
          <PackageCard
            key={index}
            package={{
              title: hotel.title,
              description: hotel.description,
              price: hotel.price,
              image: hotel.images[0],
            }}
            buttonText={isEnglish ? "Book Now" : "احجز الآن"}
            onClick={() => handleHotelClick(hotel)}
            showSaleLabel={index === 0}
            showCornerLabel={index === 1}
          />
        ))}
      </div>

      {selectedHotel && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 p-6 bg-white/10 backdrop-blur-md rounded-xl border border-white/20"
        >
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-1/3">
              <img
                src={selectedHotel.images[0]}
                alt={selectedHotel.title}
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
            <div className="w-full md:w-2/3">
              <h3 className="text-2xl font-bold text-white mb-2">{selectedHotel.title}</h3>
              <p className="text-gray-300 mb-4 whitespace-pre-line">{selectedHotel.description}</p>
              {selectedHotel.price && (
                <p className="text-lg font-semibold text-white mb-4">
                  {selectedHotel.price}
                </p>
              )}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 bg-gradient-to-r from-green-500 to-[#33C3F0] text-white font-bold rounded-lg shadow-lg hover:from-green-600 hover:to-[#2BA8C7] transition-all duration-300"
                onClick={() => handlePackageClick(selectedHotel)}
              >
                {isEnglish ? "Book Now" : "احجز الآن"}
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}
    </section>
  );
};
