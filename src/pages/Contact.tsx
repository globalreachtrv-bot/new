
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Star } from "lucide-react";
import ContactForm from "@/components/forms/ContactForm";
import { useNavigate } from "react-router-dom";

const Contact = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const content = {
    en: {
      title: "London Pleasure",
      subtitle: "The city of fog, the first city scientifically.",
      formTitle: "Send us a message",
      bookNow: "Book Now",
      bookHoneymoon: "Book Maldives Honeymoon",
      hotels: [
        {
          title: "Cumberland Hotel",
          stars: 5,
          description: "6 Nights / 7 Days\nDeluxe Room with Breakfast\nDouble room for 2 persons\nBreakfast included\nTax included\nPrice: ",
          price: "7,800 SAR",
          images: [
            "/lovable-uploads/2896b4ba-5737-4a5d-9776-d876f92e528a.png",
            "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png"
          ]
        },
        {
          title: "Thistle London Marble Arch",
          stars: 5,
          description: "6 Nights / 7 Days\nDeluxe Room with Breakfast\nDouble room for 2 persons\nBreakfast included\nTax included\nPrice: ",
          price: "8,000 SAR",
          images: [
            "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png",
            "/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png"
          ]
        }
      ]
    },
    ar: {
      title: "متعة لندن",
      subtitle: "مدينة الضباب المدينة الأولى علمياً",
      formTitle: "أرسل لنا رسالة",
      bookNow: "احجز الآن",
      bookHoneymoon: "احجز شهر العسل في المالديف",
      hotels: [
        {
          title: "فندق كمبرلاند",
          stars: 5,
          description: "٦ ليالي / ٧ أيام\nغرفة ديلوكس مع إفطار\nغرفة دبل لشخصين\nشامل الفطار\nشامل الضريبة\nالسعر: ",
          price: "7800 ريال",
          images: [
            "/lovable-uploads/2896b4ba-5737-4a5d-9776-d876f92e528a.png",
            "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png"
          ]
        },
        {
          title: "فندق ثيسل لندن ماربل آرك",
          stars: 5,
          description: "٦ ليالي / ٧ أيام\nغرفة ديلوكس مع إفطار\nغرفة دبل لشخصين\nشامل الفطار\nشامل الضريبة\nالسعر: ",
          price: "8000 ريال",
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

  const handleBookHoneymoon = () => {
    navigate('/maldives-offer');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-primary font-tajawal mb-4">
            {text.title}
          </h1>
          <p className="text-xl text-gray-600 font-tajawal">
            {text.subtitle}
          </p>
          
          {/* زر احجز شهر العسل */}
          <motion.button
            onClick={handleBookHoneymoon}
            className="mt-6 bg-[#ea384c] hover:bg-[#ea384c]/90 text-white font-bold py-3 px-6 rounded-lg transition duration-300 font-tajawal"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {text.bookHoneymoon}
          </motion.button>
        </motion.div>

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
                    <div className="text-gray-600 font-tajawal mt-4">
                      <p className="whitespace-pre-line">{hotel.description}</p>
                      <p className="text-[#ea384c] font-bold mt-2">{hotel.price}</p>
                    </div>
                    <motion.button
                      onClick={handleBookNow}
                      className="mt-6 w-full bg-accent hover:bg-accent/90 text-white font-bold py-3 px-6 rounded-lg transition duration-300"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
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
