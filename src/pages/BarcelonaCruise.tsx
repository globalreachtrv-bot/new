
import { useContext } from "react";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { LanguageContext } from "../App";
import { Button } from "@/components/ui/button";
import { Features } from "@/components/cruise/Features";
import { Prices } from "@/components/cruise/Prices";
import { Itinerary } from "@/components/cruise/Itinerary";
import { Includes } from "@/components/cruise/Includes";
import { cruiseContent } from "@/data/cruiseContent";

const BarcelonaCruise = () => {
  const { isEnglish } = useContext(LanguageContext);
  const text = cruiseContent[isEnglish ? 'en' : 'ar'];

  return (
    <div 
      className="min-h-screen bg-[#1EAEDB] bg-opacity-90"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1500375592092-40eb2168fd21')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay',
      }}
    >
      <div className="bg-black/10 min-h-screen">
        <Navbar />
        
        <main className="container mx-auto px-4 pt-24 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-tajawal font-bold text-white mb-4">
              {text.title}
            </h1>
            <p className="text-xl text-white/90 font-tajawal">
              {text.subtitle}
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-xl overflow-hidden mb-8 shadow-xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21"
                alt="Barcelona Cruise"
                className="w-full h-[400px] object-cover"
              />
            </motion.div>

            <div className="bg-white/95 rounded-xl p-8 mb-8 shadow-xl">
              <p className="text-gray-700 font-tajawal text-lg leading-relaxed">
                {text.description}
              </p>
            </div>

            <Features features={text.features} />
            <Prices prices={text.prices} />
            <Includes 
              includes={text.includes} 
              excludes={text.excludes}
              isEnglish={isEnglish}
            />
            <Itinerary 
              title={isEnglish ? "Cruise Itinerary" : "مسار الرحلة"}
              stops={text.itinerary}
              isEnglish={isEnglish}
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-white font-tajawal text-xl px-12 py-6"
              >
                {text.buttonText}
              </Button>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BarcelonaCruise;
