
import { useContext } from "react";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { LanguageContext } from "../App";
import { useNavigate } from "react-router-dom";
import { DestinationsChart } from "@/components/hotels/DestinationsChart";
import { DealsGrid } from "@/components/hotels/DealsGrid";
import { hotelsContent } from "@/data/hotelsContent";

const Hotels = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = hotelsContent[currentLang];

  const handleDealClick = (title: string) => {
    if (title.includes("London") || title.includes("لندن")) {
      navigate('/london-tour');
    }
  };

  return (
    <div 
      className="min-h-screen relative"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
      
      <div className="relative">
        <Navbar />
        
        <main className="container mx-auto px-4 pt-24 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl font-tajawal font-bold text-white mb-4">
              {text.title}
            </h1>
            <p className="text-xl text-gray-200 font-tajawal">
              {text.subtitle}
            </p>
          </motion.div>

          <DestinationsChart title={text.chartTitle} />
          <DealsGrid deals={text.deals} onDealClick={handleDealClick} />
        </main>
      </div>
    </div>
  );
};

export default Hotels;
