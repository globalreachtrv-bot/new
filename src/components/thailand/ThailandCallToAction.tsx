import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft, CalendarDays, Plane } from "lucide-react";

interface ThailandCallToActionProps {
  isEnglish: boolean;
}

export const ThailandCallToAction = ({ isEnglish }: ThailandCallToActionProps) => {
  const { isEnglish: contextIsEnglish } = useContext(LanguageContext);
  
  const scrollToBookingForm = () => {
    const bookingForm = document.querySelector('.booking-form-section');
    if (bookingForm) {
      bookingForm.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  return (
    <motion.div 
      className="bg-gradient-to-r from-green-800/60 via-green-700/40 to-green-800/60 backdrop-blur-md rounded-2xl p-8 lg:p-12 border border-white/10 shadow-lg text-center mb-16"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-center mb-6">
          <div className="bg-green-500/30 p-3 rounded-full">
            <CalendarDays className="w-8 h-8 text-green-300" />
          </div>
        </div>
        
        <h2 className="text-3xl font-bold text-white mb-4">
          {isEnglish ? "Ready to Experience Thailand?" : "مستعد لتجربة تايلاند؟"}
        </h2>
        
        <p className="text-white/90 text-lg mb-8">
          {isEnglish 
            ? "Book your dream vacation now and discover the beauty of Thailand with our exclusive packages." 
            : "احجز عطلتك الحلم الآن واكتشف جمال تايلاند مع باقاتنا الحصرية."}
        </p>
        
        <motion.button 
          onClick={scrollToBookingForm}
          className="group bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-600 hover:to-cyan-600 text-white font-bold py-4 px-8 rounded-full shadow-lg transform transition-all duration-300 hover:scale-105 flex items-center gap-2 mx-auto"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          {isEnglish ? (
            <>
              Book Your Trip Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </>
          ) : (
            <>
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              احجز رحلتك الآن
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
};
