
import { useContext } from "react";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { LanguageContext } from "../App";
import { useNavigate } from "react-router-dom";
import { VisaCard } from "@/components/visa/VisaCard";
import { visaContent } from "@/data/visaContent";

const Visas = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = visaContent[currentLang];

  const handleVisaCardClick = (visaTitle: string) => {
    const visaSlug = visaTitle.toLowerCase().replace(/\s+/g, '-');
    navigate(`/visas/${visaSlug}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-tajawal font-bold text-primary mb-4">
            {text.title}
          </h1>
          <p className="text-xl text-gray-600 font-tajawal">
            {text.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {text.services.map((service, index) => (
            <VisaCard
              key={index}
              index={index}
              title={service.title}
              description={service.description}
              price={service.price}
              duration={service.duration}
              image={service.image}
              onClick={() => handleVisaCardClick(service.title)}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Visas;
