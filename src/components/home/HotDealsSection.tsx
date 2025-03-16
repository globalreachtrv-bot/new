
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

  const handleMoscowClick = () => {
    navigate('/moscow-offers');
  };

  // Helper function to get the correct text based on language
  const getLocalizedText = (textObj: any) => {
    if (!textObj) return '';
    if (typeof textObj === 'string') return textObj;
    return isEnglish ? textObj.en : textObj.ar;
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-transparent via-black/30 to-transparent backdrop-blur-sm">
      <div className="container mx-auto">
        <div className="flex items-center justify-center gap-6 mb-12">
          <h2 className="text-4xl font-tajawal font-bold text-white text-center">
            {getLocalizedText(text.hotDeals.title)}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {text.hotDeals.packages.map((deal: any, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-md rounded-xl overflow-hidden shadow-xl border border-white/10"
              onClick={() => {
                const title = getLocalizedText(deal.title);
                if (title === (isEnglish ? "London Joy" : "متعة لندن")) {
                  handleLondonClick();
                } else if (title === (isEnglish ? "Paris Romance" : "رومانسية باريس")) {
                  handleParisClick(new MouseEvent('click') as any);
                } else if (title === (isEnglish ? "Egypt Nights" : "ليالي مصر")) {
                  handleCairoClick();
                } else if (title === (isEnglish ? "Moscow Beauty" : "جمال موسكو")) {
                  handleMoscowClick();
                }
              }}
            >
              <div 
                className="h-48 w-full"
                style={{
                  backgroundImage: `url(${deal.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              />
              <div className="p-4">
                <h3 className="text-xl font-tajawal font-bold text-white mb-2">
                  {getLocalizedText(deal.title)}
                </h3>
                <p className="text-gray-300 font-tajawal mb-3 text-sm whitespace-pre-line">
                  {getLocalizedText(deal.description)}
                </p>
                <div className="flex justify-between items-center">
                  <p className="text-xl font-bold text-accent">
                    {getLocalizedText(deal.price)}
                  </p>
                  <Button 
                    variant="outline"
                    className="text-white hover:text-accent border-white hover:border-accent"
                  >
                    {isEnglish ? "Book Now" : "احجز الآن"}
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
