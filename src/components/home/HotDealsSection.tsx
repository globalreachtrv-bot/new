
import { useContext } from "react";
import { motion } from "framer-motion";
import { LanguageContext } from "../../App";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";

export const HotDealsSection = ({ text }: { text: any }) => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const handleCardClick = (dealLink: string) => {
    if (dealLink) {
      navigate(dealLink);
    }
  };

  // Check if packages exist in the text object
  const hasPackages = text && text.hotDeals && Array.isArray(text.hotDeals.packages) && text.hotDeals.packages.length > 0;

  if (!hasPackages) {
    console.log('No hot deals packages found:', text);
    return null;
  }

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-transparent via-black/30 to-transparent backdrop-blur-sm">
      <div className="container mx-auto">
        <div className="flex items-center justify-center gap-6 mb-12">
          <h2 className="text-4xl font-tajawal font-bold text-white text-center">
            {text.hotDeals.title || (isEnglish ? "Hot Deals" : "عروض مميزة")}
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
              className="bg-white/10 backdrop-blur-md rounded-xl overflow-hidden shadow-xl border border-white/10 cursor-pointer"
              onClick={() => handleCardClick(deal.link)}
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
                  {isEnglish ? deal.title.en : deal.title.ar}
                </h3>
                <p className="text-gray-300 font-tajawal mb-3 text-sm">
                  {isEnglish ? deal.description.en : deal.description.ar}
                </p>
                <div className="flex justify-between items-center">
                  <p className="text-xl font-bold text-accent">
                    {isEnglish ? deal.price.en : deal.price.ar}
                  </p>
                  <Button 
                    variant="outline"
                    className="text-white hover:text-accent border-white hover:border-accent"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCardClick(deal.link);
                    }}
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
