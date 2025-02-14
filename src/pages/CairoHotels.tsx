
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../App";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CairoHotels = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const content = {
    en: {
      title: "Cairo Hotels",
      subtitle: "Discover our best hotel deals in Cairo",
      bookNow: "Book Now",
      hotels: [
        {
          title: "Conrad Cairo Hotel",
          stars: 5,
          description: "Experience luxury living at Conrad Cairo. Located in the heart of the city with stunning Nile views.\n\nDeluxe room for 2 persons\nBreakfast included\nTax included\nDuration: 5 days\n\nPrice: 5,000 SAR",
          images: [
            "/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png",
            "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png"
          ]
        },
        {
          title: "Sofitel El Gezirah",
          stars: 5,
          description: "Luxury hotel on the banks of the Nile, offering exceptional views and world-class service.\n\nPremium room for 2 persons\nBreakfast included\nTax included\nDuration: 5 days\n\nPrice: 5,500 SAR",
          images: [
            "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png",
            "/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png"
          ]
        },
        {
          title: "Cairo Marriott Hotel Omar Khayyam",
          stars: 5,
          description: "Historic palace turned luxury hotel with beautiful gardens and Nile views.\n\nDouble room for 2 persons\nBreakfast included\nTax included\nDuration: 5 days\n\nPrice: 3,500 SAR",
          images: [
            "/lovable-uploads/ee6c4306-aea2-4201-b176-0c797a1fc984.png",
            "/lovable-uploads/628b7be9-f599-450d-867f-a98f177842e5.png"
          ]
        },
        {
          title: "Fairmont Nile City",
          stars: 5,
          description: "Modern luxury hotel offering breathtaking views of the Nile river and premium amenities.\n\nDouble room for 2 persons\nBreakfast included\nTax included\nDuration: 5 days\n\nPrice: 5,000 SAR",
          images: [
            "/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png",
            "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png"
          ]
        }
      ]
    },
    ar: {
      title: "فنادق القاهرة",
      subtitle: "اكتشف أفضل عروض الفنادق في القاهرة",
      bookNow: "احجز الآن",
      hotels: [
        {
          title: "فندق كونراد القاهرة",
          stars: 5,
          description: "استمتع بالإقامة الفاخرة في كونراد القاهرة. يقع في قلب المدينة مع إطلالات خلابة على النيل\n\n"
          + "غرفة ديلوكس لشخصين\n"
          + "مع الإفطار\n"
          + "شامل الضريبة\n"
          + "لمدة 5 أيام\n\n"
          + "السعر: 5000 ريال",
          images: [
            "/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png",
            "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png"
          ]
        },
        {
          title: "سوفيتيل الجزيرة",
          stars: 5,
          description: "فندق فاخر على ضفاف النيل، يوفر إطلالات استثنائية وخدمة عالمية المستوى\n\n"
          + "غرفة بريميوم لشخصين\n"
          + "مع الإفطار\n"
          + "شامل الضريبة\n"
          + "لمدة 5 أيام\n\n"
          + "السعر: 5500 ريال",
          images: [
            "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png",
            "/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png"
          ]
        },
        {
          title: "فندق ماريوت القاهرة عمر الخيام",
          stars: 5,
          description: "قصر تاريخي تحول إلى فندق فاخر مع حدائق جميلة وإطلالات على النيل\n\n"
          + "غرفة لشخصين\n"
          + "شامل الإفطار\n"
          + "شامل الضريبة\n"
          + "لمدة 5 أيام\n\n"
          + "السعر: 3500 ريال",
          images: [
            "/lovable-uploads/ee6c4306-aea2-4201-b176-0c797a1fc984.png",
            "/lovable-uploads/628b7be9-f599-450d-867f-a98f177842e5.png"
          ]
        },
        {
          title: "فندق فيرمونت النيل",
          stars: 5,
          description: "فندق فاخر حديث يوفر إطلالات خلابة على نهر النيل ومرافق متميزة\n\n"
          + "غرفة لشخصين\n"
          + "شامل الإفطار\n"
          + "شامل الضريبة\n"
          + "لمدة 5 أيام\n\n"
          + "السعر: 5000 ريال",
          images: [
            "/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png",
            "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png"
          ]
        }
      ]
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="w-full h-[300px] relative overflow-hidden">
        <img 
          src="/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png"
          alt="Cairo Hotels Banner"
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

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          {text.hotels.map((hotel, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <div className="md:flex">
                <div className="md:w-1/2">
                  <Carousel className="relative h-[300px]">
                    <CarouselContent>
                      {hotel.images.map((image, imgIndex) => (
                        <CarouselItem key={imgIndex}>
                          <motion.div 
                            initial={{ scale: 0.95 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="relative h-[300px] overflow-hidden border-4 border-primary/20"
                          >
                            <motion.img 
                              src={image}
                              alt={`${hotel.title} - Image ${imgIndex + 1}`}
                              className="w-full h-full object-cover"
                              initial={{ scale: 1.1 }}
                              animate={{ scale: 1 }}
                              transition={{ duration: 0.7 }}
                            />
                          </motion.div>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="left-2" />
                    <CarouselNext className="right-2" />
                  </Carousel>
                </div>
                <div className="md:w-1/2 p-8">
                  <div className="space-y-2">
                    <motion.h2 
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                      className="text-2xl font-bold font-tajawal mb-2 text-primary"
                    >
                      {hotel.title}
                    </motion.h2>
                    <div className="flex items-center gap-1">
                      {[...Array(hotel.stars)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-gray-600 font-tajawal mt-4"
                  >
                    <p className="whitespace-pre-line mb-4">{hotel.description}</p>
                    <motion.button
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 }}
                      onClick={() => navigate('/contact')}
                      className="mt-6 w-full bg-accent hover:bg-accent/90 text-white font-bold py-3 px-6 rounded-lg transition duration-300"
                    >
                      {text.bookNow}
                    </motion.button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default CairoHotels;
