
import { Hotel } from "@/types/hotel";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface CairoHotelCardProps extends Hotel {
  onBookNow: () => void;
  bookNowText: string;
  index: number;
}

export const CairoHotelCard = ({ 
  title, 
  stars, 
  description, 
  images, 
  onBookNow, 
  bookNowText, 
  index 
}: CairoHotelCardProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden"
    >
      <div className="md:flex">
        <div className="md:w-1/2">
          <Carousel className="relative h-[300px]">
            <CarouselContent>
              {images.map((image, imgIndex) => (
                <CarouselItem key={imgIndex}>
                  <motion.div 
                    initial={{ scale: 0.95 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="relative h-[300px] overflow-hidden border-4 border-primary/20"
                  >
                    <motion.img 
                      src={image}
                      alt={`${title} - Image ${imgIndex + 1}`}
                      className="w-full h-full object-cover"
                      initial={{ scale: 1.1 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.7 }}
                    />
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2" />
            <CarouselNext className="right-2" />
          </Carousel>
        </div>
        <div className="md:w-1/2 p-8">
          <div className="space-y-2">
            <motion.h2 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="text-2xl font-bold font-tajawal mb-2 text-primary"
            >
              {title}
            </motion.h2>
            <div className="flex items-center gap-1">
              {[...Array(stars)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gray-600 font-tajawal mt-4"
          >
            <p className="whitespace-pre-line mb-4">{description}</p>
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              onClick={onBookNow}
              className="mt-6 w-full bg-accent hover:bg-accent/90 text-white font-bold py-3 px-6 rounded-lg transition duration-300"
            >
              {bookNowText}
            </motion.button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};
