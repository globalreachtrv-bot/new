
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Star } from "lucide-react";
import ContactForm from "@/components/forms/ContactForm";

const Contact = () => {
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      title: "Romantic Santorini",
      subtitle: "Experience the magic of Santorini with our luxurious honeymoon packages",
      formTitle: "Send us a message",
      bookNow: "Book Now",
      hotels: [
        {
          title: "Canaves Oia Suites & Spa",
          stars: 5,
          description: "7 Nights - 8 Days\nArrival and departure included\nLuxury Suite with Caldera View\nBreakfast included\nComplete honeymoon program\nPrice: ",
          price: "14,000 SAR",
          images: [
            "/lovable-uploads/e355b54a-5a2b-4afc-ba44-ca075210361f.png",
            "/lovable-uploads/e5b85a13-4aef-4f86-aa3a-bd5605bd7076.png"
          ]
        },
        {
          title: "Katikies Hotel",
          stars: 5,
          description: "7 Nights - 8 Days\nArrival and departure included\nSuite with Aegean Sea View\nBreakfast included\nComplete honeymoon program\nPrice: ",
          price: "14,000 SAR",
          images: [
            "/lovable-uploads/e5b85a13-4aef-4f86-aa3a-bd5605bd7076.png",
            "/lovable-uploads/e355b54a-5a2b-4afc-ba44-ca075210361f.png"
          ]
        },
        {
          title: "Grace Hotel Santorini",
          stars: 5,
          description: "7 Nights - 8 Days\nArrival and departure included\nDeluxe Suite with Private Pool\nBreakfast included\nComplete honeymoon program\nPrice: ",
          price: "14,000 SAR",
          images: [
            "/lovable-uploads/e4ad6768-ca93-4b09-a6e6-7950a0f773b3.png",
            "/lovable-uploads/81a54cd0-79fb-48e7-8a8c-1195a4bae151.png"
          ]
        },
        {
          title: "Andronis Luxury Suites",
          stars: 5,
          description: "7 Nights - 8 Days\nArrival and departure included\nLuxury Suite with Infinity Pool\nBreakfast included\nComplete honeymoon program\nPrice: ",
          price: "14,000 SAR",
          images: [
            "/lovable-uploads/81a54cd0-79fb-48e7-8a8c-1195a4bae151.png",
            "/lovable-uploads/e4ad6768-ca93-4b09-a6e6-7950a0f773b3.png"
          ]
        }
      ]
    },
    ar: {
      title: "رومانسية سانتوريني",
      subtitle: "اختبر سحر سانتوريني مع باقات شهر العسل الفاخرة",
      formTitle: "أرسل لنا رسالة",
      bookNow: "احجز الآن",
      hotels: [
        {
          title: "منتجع Canaves Oia Suites & Spa",
          stars: 5,
          description: "7 ليالي - 8 أيام\nشامل الاستقبال والتوديع\nجناح فاخر مع إطلالة كالديرا\nشامل الإفطار\nبرنامج شهر عسل متكامل\nالسعر: ",
          price: "14,000 ريال",
          images: [
            "/lovable-uploads/e355b54a-5a2b-4afc-ba44-ca075210361f.png",
            "/lovable-uploads/e5b85a13-4aef-4f86-aa3a-bd5605bd7076.png"
          ]
        },
        {
          title: "منتجع Katikies Hotel",
          stars: 5,
          description: "7 ليالي - 8 أيام\nشامل الاستقبال والتوديع\nجناح مع إطلالة على بحر إيجة\nشامل الإفطار\nبرنامج شهر عسل متكامل\nالسعر: ",
          price: "14,000 ريال",
          images: [
            "/lovable-uploads/e5b85a13-4aef-4f86-aa3a-bd5605bd7076.png",
            "/lovable-uploads/e355b54a-5a2b-4afc-ba44-ca075210361f.png"
          ]
        },
        {
          title: "منتجع Grace Hotel Santorini",
          stars: 5,
          description: "7 ليالي - 8 أيام\nشامل الاستقبال والتوديع\nجناح ديلوكس مع مسبح خاص\nشامل الإفطار\nبرنامج شهر عسل متكامل\nالسعر: ",
          price: "14,000 ريال",
          images: [
            "/lovable-uploads/e4ad6768-ca93-4b09-a6e6-7950a0f773b3.png",
            "/lovable-uploads/81a54cd0-79fb-48e7-8a8c-1195a4bae151.png"
          ]
        },
        {
          title: "منتجع Andronis Luxury Suites",
          stars: 5,
          description: "7 ليالي - 8 أيام\nشامل الاستقبال والتوديع\nجناح فاخر مع مسبح لا نهائي\nشامل الإفطار\nبرنامج شهر عسل متكامل\nالسعر: ",
          price: "14,000 ريال",
          images: [
            "/lovable-uploads/81a54cd0-79fb-48e7-8a8c-1195a4bae151.png",
            "/lovable-uploads/e4ad6768-ca93-4b09-a6e6-7950a0f773b3.png"
          ]
        }
      ]
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  const handleBookNow = () => {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12 max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-primary font-tajawal mb-6 leading-tight">
            {text.title}
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 font-tajawal">
            {text.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto mb-16">
          {text.hotels.map((hotel, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.3 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={hotel.images[0]}
                  alt={hotel.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 flex items-center gap-1 bg-white/90 rounded-full px-3 py-1">
                  {[...Array(hotel.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
              <div className="p-8">
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold font-tajawal text-primary">
                    {hotel.title}
                  </h2>
                  <div className="text-gray-600 font-tajawal">
                    <p className="whitespace-pre-line leading-relaxed">{hotel.description}</p>
                    <p className="text-[#ea384c] font-bold text-xl mt-4">{hotel.price}</p>
                  </div>
                  <motion.button
                    onClick={handleBookNow}
                    className="mt-6 w-full bg-[#ea384c] hover:bg-[#ea384c]/90 text-white font-bold py-4 px-6 rounded-lg transition duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {text.bookNow}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div id="contact-form" className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold font-tajawal text-center mb-8">{text.formTitle}</h2>
          <ContactForm />
        </div>
      </main>
    </div>
  );
};

export default Contact;
