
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
      title: "Cairo Nights",
      subtitle: "Experience luxury living in the heart of Cairo with stunning Nile views.",
      formTitle: "Send us a message",
      bookNow: "Book Now",
      hotels: [
        {
          title: "Conrad Cairo Hotel",
          stars: 5,
          description: "Double room for 2 persons\nTax included\nDouble room price: 3,500 SAR",
          images: [
            "/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png",
            "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png"
          ]
        },
        {
          title: "Sofitel El Gezirah",
          stars: 5,
          description: "Double room for 2 persons\nBreakfast included\nTax included\n5 days stay\nPrice: 4,500 SAR",
          images: [
            "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png",
            "/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png"
          ]
        }
      ]
    },
    ar: {
      title: "ليالي القاهرة",
      subtitle: "استمتع بإقامة فاخرة في قلب القاهرة مع إطلالات خلابة على النيل.",
      formTitle: "أرسل لنا رسالة",
      bookNow: "احجز الآن",
      hotels: [
        {
          title: "فندق كونراد القاهرة",
          stars: 5,
          description: "غرفة دبل لشخصين\nشامل الضريبة\nغرفة دبل بـ3500 ريال",
          images: [
            "/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png",
            "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png"
          ]
        },
        {
          title: "سوفيتيل الجزيرة",
          stars: 5,
          description: "غرفة دبل لشخصين\nشامل الفطار\nشامل الضريبة\nإقامة 5 أيام\nبـ4500 ريال",
          images: [
            "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png",
            "/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png"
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
      
      <div className="w-full h-[300px] relative overflow-hidden">
        <img 
          src="/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png"
          alt="Contact Us Banner"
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
          </motion.div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12 -mt-20 relative z-10">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xl text-gray-600 font-tajawal text-center mb-8"
        >
          {text.subtitle}
        </motion.p>

        {/* Hotels Cards */}
        <div className="max-w-4xl mx-auto mb-12 space-y-8">
          {text.hotels.map((hotel, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.3 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <div className="md:flex">
                <div className="md:w-1/2">
                  <img 
                    src={hotel.images[0]}
                    alt={hotel.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:w-1/2 p-8">
                  <div className="space-y-2">
                    <h2 className="text-2xl font-bold font-tajawal mb-2 text-primary">
                      {hotel.title}
                    </h2>
                    <div className="flex items-center gap-1">
                      {[...Array(hotel.stars)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-gray-600 font-tajawal mt-4 whitespace-pre-line">
                      {hotel.description}
                    </p>
                    <motion.button
                      onClick={handleBookNow}
                      className="mt-6 w-full bg-accent hover:bg-accent/90 text-white font-bold py-3 px-6 rounded-lg transition duration-300"
                    >
                      {text.bookNow}
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Contact Form */}
        <div id="contact-form" className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold font-tajawal text-center mb-8">{text.formTitle}</h2>
          <ContactForm />
        </div>
      </main>
    </div>
  );
};

export default Contact;
