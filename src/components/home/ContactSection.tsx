import { useContext } from "react";
import { motion } from "framer-motion";
import { LanguageContext } from "../../App";
import { MessageCircle } from "lucide-react";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
export const ContactSection = ({
  text
}: {
  text: any;
}) => {
  const navigate = useNavigate();
  const {
    isEnglish
  } = useContext(LanguageContext);
  const whatsappNumber = "966535199242";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;
  return <section className="py-16 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex justify-center">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 max-w-3xl w-full px-[36px] py-[2px] my-[2px] mx-[3px] rounded-none">
            <div className="text-center mb-6 px-0 py-0 my-0 mx-[185px]">
              <motion.div initial={{
              scale: 0.8,
              opacity: 0
            }} whileInView={{
              scale: 1,
              opacity: 1
            }} transition={{
              duration: 0.5
            }} className="flex justify-center mb-4 mx-[170px]">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <MessageCircle size={30} className="text-primary" />
                </div>
              </motion.div>
              
              <motion.h3 initial={{
              y: 20,
              opacity: 0
            }} whileInView={{
              y: 0,
              opacity: 1
            }} transition={{
              duration: 0.5,
              delay: 0.1
            }} className="text-xl md:text-2xl mb-4 font-tajawal font-bold text-white">
                {isEnglish ? "Contact us via WhatsApp" : "تواصل معنا عبر الواتساب"}
              </motion.h3>
            </div>
            
            <div className="flex flex-col items-center justify-center space-y-4">
              <motion.div initial={{
              y: 20,
              opacity: 0
            }} whileInView={{
              y: 0,
              opacity: 1
            }} transition={{
              duration: 0.5,
              delay: 0.2
            }}>
                <Button onClick={() => window.open(whatsappLink, '_blank')} className="px-8 py-6 flex items-center space-x-2 bg-[#25D366] hover:bg-[#20BD5C] text-white rounded-xl text-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="white" className="mr-2">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  <span className="text-white">WhatsApp</span>
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};