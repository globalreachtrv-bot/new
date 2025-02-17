
import { useContext } from "react";
import { motion } from "framer-motion";
import { LanguageContext } from "../../App";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";

export const HotDealsSection = ({ text }: { text: any }) => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const handleParisClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate('/paris-offer');
  };

  const handleCairoClick = () => {
    navigate('/cairo-hotels');
  };

  const handleLondonClick = () => {
    navigate('/london-tour');
  };

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-transparent via-black/30 to-transparent backdrop-blur-sm">
      <div className="container mx-auto">
        <div className="flex items-center justify-center gap-6 mb-16">
          <h2 className="text-4xl font-tajawal font-bold text-white text-center">
            {text.hotDeals.title}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {text.hotDeals.packages.map((deal: any, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.4 }}
              className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-2xl hover:shadow-3xl transition-all overflow-hidden border border-white/10"
              onClick={
                deal.title === (isEnglish ? "London Joy" : "متعة لندن") 
                  ? handleLondonClick 
                  : deal.title === (isEnglish ? "Paris Romance" : "رومانسية باريس") 
                    ? handleParisClick 
                    : deal.title === (isEnglish ? "Cairo Nights" : "ليالي القاهرة") 
                      ? handleCairoClick 
                      : undefined
              }
            >
              <div 
                className="w-full h-56 mb-6 rounded-xl overflow-hidden"
                style={{
                  backgroundImage: `url(${deal.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              />
              <h3 className="text-3xl font-tajawal font-bold text-white mb-4">{deal.title}</h3>
              <p className="text-gray-200 font-tajawal mb-6 text-lg">{deal.description}</p>
              <p className="text-4xl font-bold text-accent mb-6">{deal.price}</p>
              <Button 
                className="w-full bg-accent hover:bg-accent/90 text-white font-tajawal font-medium text-lg py-6 rounded-xl transition-colors"
              >
                {isEnglish ? "Book Now" : "احجز الآن"}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
