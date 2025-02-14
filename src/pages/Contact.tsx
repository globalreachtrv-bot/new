
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Star, Flame } from "lucide-react";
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
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed"
      style={{ 
        backgroundImage: 'url(/lovable-uploads/3cd0947e-9599-49e4-9bce-d062801a006b.png)',
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        backgroundBlendMode: 'overlay'
      }}
    >
      <div className="bg-[#ea384c] text-white py-2 overflow-hidden">
        <div className="flex items-center justify-center space-x-2">
          <Flame className="w-5 h-5 animate-pulse" />
          <div className="whitespace-nowrap animate-slide">
            <span className="text-lg font-tajawal">
              {isEnglish ? 
                "Special Honeymoon Offers | Luxury Suites with Private Pools | Romantic Sunset Views | All-Inclusive Packages | Save up to 25% on Early Bookings" :
                "عروض شهر عسل خاصة | أجنحة فاخرة مع مسابح خاصة | إطلالات غروب رومانسية | باقات شاملة | وفر حتى 25% على الحجوزات المبكرة"}
            </span>
          </div>
          <Flame className="w-5 h-5 animate-pulse" />
        </div>
      </div>
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 max-w-3xl mx-auto"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-primary font-tajawal mb-4 leading-tight backdrop-blur-sm bg-white/30 py-2 rounded-lg">
            {text.title}
          </h1>
          <p className="text-lg md:text-xl text-gray-700 font-tajawal backdrop-blur-sm bg-white/30 py-2 rounded-lg">
            {text.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto mb-12">
          {text.hotels.map((hotel, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white/95 backdrop-blur-sm rounded-lg shadow hover:shadow-lg transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={hotel.images[0]}
                  alt={hotel.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 right-2 flex items-center gap-0.5 bg-white/90 rounded-full px-2 py-0.5">
                  {[...Array(hotel.stars)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
              <div className="p-4">
                <div className="space-y-2">
                  <h2 className="text-xl font-bold font-tajawal text-primary leading-tight">
                    {hotel.title}
                  </h2>
                  <div className="text-gray-600 font-tajawal text-sm">
                    <p className="whitespace-pre-line leading-relaxed">{hotel.description}</p>
                    <p className="text-[#ea384c] font-bold text-lg mt-2">{hotel.price}</p>
                  </div>
                  <motion.button
                    onClick={handleBookNow}
                    className="mt-3 w-full bg-[#ea384c] hover:bg-[#ea384c]/90 text-white font-bold py-2 px-4 rounded-md text-sm transition duration-300"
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

        <div id="contact-form" className="max-w-2xl mx-auto bg-white/95 backdrop-blur-sm p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold font-tajawal text-center mb-6">{text.formTitle}</h2>
          <ContactForm />
        </div>
      </main>
    </div>
  );
};

export default Contact;
