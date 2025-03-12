
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../App";
import ContactForm from "@/components/forms/ContactForm";
import { PromotionalBanner } from "@/components/announcements/PromotionalBanner";
import { FooterSection } from "@/components/home/FooterSection";

const Contact = () => {
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      title: "Contact Us",
      subtitle: "Get in touch with our team",
      formTitle: "Send us a message",
      promotionalText: "Special Honeymoon Offers | Luxury Suites with Private Pools | Romantic Sunset Views | All-Inclusive Packages | Save up to 25% on Early Bookings"
    },
    ar: {
      title: "اتصل بنا",
      subtitle: "تواصل مع فريقنا",
      formTitle: "أرسل لنا رسالة",
      promotionalText: "عروض شهر عسل خاصة | أجنحة فاخرة مع مسابح خاصة | إطلالات غروب رومانسية | باقات شاملة | وفر حتى 25% على الحجوزات المبكرة"
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  return (
    <div className="min-h-screen flex flex-col">
      <div 
        className="flex-grow bg-cover bg-center"
        style={{ 
          backgroundImage: 'url(/lovable-uploads/3cd0947e-9599-49e4-9bce-d062801a006b.png)',
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          backgroundBlendMode: 'overlay'
        }}
      >
        <PromotionalBanner text={text.promotionalText} />
        <Navbar />
        
        <main className="container mx-auto px-4 py-8 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-primary font-tajawal mb-4">
              {text.title}
            </h1>
            <p className="text-lg md:text-xl text-gray-700 font-tajawal">
              {text.subtitle}
            </p>
          </motion.div>

          <div id="contact-form" className="max-w-2xl mx-auto bg-white/95 p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold font-tajawal text-center mb-6">{text.formTitle}</h2>
            <ContactForm />
          </div>
        </main>
      </div>
      <FooterSection />
    </div>
  );
};

export default Contact;
