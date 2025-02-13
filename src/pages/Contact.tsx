
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import ContactForm from "@/components/forms/ContactForm";
import { useContext } from "react";
import { LanguageContext } from "../App";

const Contact = () => {
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      title: "Contact Us",
      subtitle: "Get in touch with us for any inquiries or support",
      parisTitle: "Warwick Paris",
      parisDescription: "Located in the heart of Paris, Warwick Paris is just 90 meters from the Champs-Élysées and 650 meters from the Arc de Triomphe.\n\nDouble room for 2 persons\nBreakfast included\nTax included\nDuration: 7 days\n\nPrice: 3,560 SAR"
    },
    ar: {
      title: "اتصل بنا",
      subtitle: "تواصل معنا لأي استفسارات أو دعم",
      parisTitle: "وريك باريس",
      parisDescription: "يقع وريك باريس في قلب باريس على بُعد 90 متر فقط من الشانزلزيه و650 متر من قوس النصر\n\nغرفه دبل لشخصين\nمع الافطار\nشامل الضريبه\nلمده 7 ايام\n\nسعر: 3560 ريال"
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="w-full h-[300px] relative overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a"
          alt="Contact Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white font-tajawal mb-4">
              {text.title}
            </h1>
            <p className="text-xl text-white/90 font-tajawal">
              {text.subtitle}
            </p>
          </motion.div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12 -mt-20 relative z-10">
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/2">
                <img 
                  src="https://images.unsplash.com/photo-1431274172761-fca41d930114"
                  alt="Paris"
                  className="w-full h-[300px] object-cover"
                />
              </div>
              <div className="md:w-1/2 p-8">
                <h2 className="text-2xl font-bold font-tajawal mb-4 text-primary">
                  {text.parisTitle}
                </h2>
                <p className="text-gray-600 font-tajawal leading-relaxed whitespace-pre-line">
                  {text.parisDescription}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8">
          <ContactForm />
        </div>
      </main>
    </div>
  );
};

export default Contact;
