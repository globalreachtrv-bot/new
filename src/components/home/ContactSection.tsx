
import { useContext } from "react";
import { motion } from "framer-motion";
import { LanguageContext } from "../../App";
import { MessageCircle } from "lucide-react";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";

export const ContactSection = ({ text }: { text: any }) => {
  const navigate = useNavigate();
  const whatsappNumber = "966535199242";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-black/60 to-black/80">
      <div className="container mx-auto text-center">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-tajawal font-bold text-white mb-4"
        >
          {text.contact.title}
        </motion.h2>
        
        <motion.div 
          className="w-24 h-1 bg-gradient-to-r from-[#33C3F0] to-white mx-auto mb-8 rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: 96 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-2xl text-gray-200 font-tajawal mb-12 max-w-2xl mx-auto"
        >
          {text.contact.subtitle}
        </motion.p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              onClick={() => navigate('/contact')}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-tajawal font-medium text-xl px-12 py-6 h-[72px] min-w-[240px] rounded-xl transition-colors shadow-lg"
            >
              {text.contact.button}
            </Button>
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-gradient-to-r from-[#25D366] to-green-600 hover:from-[#20BA56] hover:to-green-700 text-white font-tajawal font-medium text-xl px-12 py-6 h-[72px] min-w-[240px] rounded-xl transition-colors shadow-lg"
            >
              <MessageCircle className="w-6 h-6" />
              <span>{text.contact.whatsapp}</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
