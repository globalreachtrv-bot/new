
import { motion } from "framer-motion";
import { HotelCard } from "../hotels/HotelCard";

interface HotelSectionProps {
  title: string;
  hotels: {
    title: string;
    stars: number;
    description: string;
    price?: string;
    images: string[];
  }[];
  isEnglish: boolean;
  onBookNow?: (hotel: any) => void;
}

export const HotelSection = ({ title, hotels, isEnglish, onBookNow }: HotelSectionProps) => {
  return (
    <section className="py-8">
      <h2 className="text-2xl md:text-3xl font-bold mb-10 text-white text-center font-tajawal">
        {title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {hotels.map((hotel, index) => (
          <motion.div
            key={hotel.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <HotelCard
              title={hotel.title}
              stars={hotel.stars}
              description={hotel.description}
              images={hotel.images}
              index={index}
              onBookNow={onBookNow ? () => onBookNow(hotel) : undefined}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};
