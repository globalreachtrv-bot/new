
import { Navbar } from "@/components/Navbar";
import { ContactForm } from "@/components/forms/ContactForm";
import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../App";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Contact = () => {
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      title: "Contact Us",
      subtitle: "We're here to help and answer any question you might have",
      address: {
        title: "Visit Us",
        text: "123 Riyadh Business District, Saudi Arabia"
      },
      phone: {
        title: "Call Us",
        text: "+966 12 345 6789"
      },
      email: {
        title: "Email Us",
        text: "info@fursannajd.com"
      },
      hours: {
        title: "Business Hours",
        text: "Sunday - Thursday: 9:00 AM - 6:00 PM"
      }
    },
    ar: {
      title: "اتصل بنا",
      subtitle: "نحن هنا للمساعدة والإجابة على أي سؤال لديك",
      address: {
        title: "زورنا",
        text: "123 حي الأعمال، الرياض، المملكة العربية السعودية"
      },
      phone: {
        title: "اتصل بنا",
        text: "+966 12 345 6789"
      },
      email: {
        title: "راسلنا",
        text: "info@fursannajd.com"
      },
      hours: {
        title: "ساعات العمل",
        text: "الأحد - الخميس: 9:00 صباحاً - 6:00 مساءً"
      }
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-16 sm:py-20">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-2xl mx-auto"
            >
              <h1 className="text-4xl font-bold text-primary font-tajawal mb-4">
                {text.title}
              </h1>
              <p className="text-lg text-gray-600 font-tajawal">
                {text.subtitle}
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="flex items-start space-x-4 rtl:space-x-reverse"
                >
                  <div className="bg-primary/10 p-3 rounded-full">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg font-tajawal text-primary mb-2">{text.address.title}</h3>
                    <p className="text-gray-600 font-tajawal">{text.address.text}</p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="flex items-start space-x-4 rtl:space-x-reverse"
                >
                  <div className="bg-primary/10 p-3 rounded-full">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg font-tajawal text-primary mb-2">{text.phone.title}</h3>
                    <p className="text-gray-600 font-tajawal">{text.phone.text}</p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="flex items-start space-x-4 rtl:space-x-reverse"
                >
                  <div className="bg-primary/10 p-3 rounded-full">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg font-tajawal text-primary mb-2">{text.email.title}</h3>
                    <p className="text-gray-600 font-tajawal">{text.email.text}</p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="flex items-start space-x-4 rtl:space-x-reverse"
                >
                  <div className="bg-primary/10 p-3 rounded-full">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg font-tajawal text-primary mb-2">{text.hours.title}</h3>
                    <p className="text-gray-600 font-tajawal">{text.hours.text}</p>
                  </div>
                </motion.div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 h-[300px]">
              <iframe
                title="Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3624.5183675740304!2d46.6821876!3d24.7135517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f03890d489399%3A0xba974d1c98e79fd5!2sRiyadh%20Saudi%20Arabia!5e0!3m2!1sen!2sus!4v1645488345876!5m2!1sen!2sus"
                className="w-full h-full rounded-lg"
                loading="lazy"
              ></iframe>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl shadow-lg p-8"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
