
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Euro, MapPin } from "lucide-react";

interface TimelineItem {
  country: string;
  date: string;
  color: string;
  description: string;
  image: string;
  price: string;
}

interface TimelineSectionProps {
  timelineItems: TimelineItem[];
  isEnglish: boolean;
}

export const TimelineSection = ({ timelineItems, isEnglish }: TimelineSectionProps) => {
  const navigate = useNavigate();

  // Split items into groups of 3
  const groupedItems = timelineItems.reduce((acc, item, index) => {
    const groupIndex = Math.floor(index / 3);
    if (!acc[groupIndex]) acc[groupIndex] = [];
    acc[groupIndex].push(item);
    return acc;
  }, [] as TimelineItem[][]);

  return (
    <section className="py-24 px-4 bg-black/30 backdrop-blur-sm">
      <div className="container mx-auto">
        <h2 className="text-5xl font-tajawal font-bold text-white text-center mb-16">
          {isEnglish ? "Europe Packages" : "باقات أوروبا"}
        </h2>

        <div className="space-y-16">
          {groupedItems.map((group, groupIndex) => (
            <div key={groupIndex} className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {group.map((item, index) => (
                <motion.div
                  key={item.country}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  whileHover={{ scale: 1.05 }}
                  className={`bg-gradient-to-br ${item.color} backdrop-blur-md rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden`}
                >
                  <div className="relative h-48 overflow-hidden">
                    <motion.div
                      className="absolute inset-0 bg-cover bg-center"
                      whileHover={{ scale: 1.1 }}
                      style={{ backgroundImage: `url(${item.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50" />
                    <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                      <p className="text-white font-bold flex items-center gap-2">
                        <Euro className="w-4 h-4" />
                        {item.price}
                      </p>
                    </div>
                  </div>

                  <div className="p-8">
                    <div className="flex items-center gap-4 justify-center mb-6">
                      <div className="bg-white/10 p-3 rounded-xl">
                        <MapPin className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-3xl font-tajawal font-bold text-white">
                        {item.country}
                      </h3>
                    </div>
                    <p className="text-xl text-white/90 font-tajawal mb-4">{item.date}</p>
                    <p className="text-lg text-white/80 font-tajawal mb-6">{item.description}</p>
                    <Button 
                      onClick={() => navigate('/contact')}
                      className="w-full bg-white/10 hover:bg-white/20 text-white font-tajawal"
                    >
                      {isEnglish ? "Book Now" : "احجز الآن"}
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
