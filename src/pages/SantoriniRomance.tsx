
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Star, Calendar, MapPin, BedDouble, Coffee, Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { LanguageContext } from "../App";

const SantoriniRomance = () => {
  const navigate = useNavigate();
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      pageTitle: "Romance in Santorini",
      hotelName1: "Mystique Luxury Hotel",
      hotelName2: "Andronis Luxury Suites",
      hotelName3: "Grace Hotel Santorini",
      description1: "Experience ultimate luxury in our cave suites with private infinity pools overlooking the caldera. Perfect for couples seeking romance and privacy.",
      description2: "Indulge in traditional Cycladic architecture combined with modern amenities. Each suite offers stunning sunset views and private terraces.",
      description3: "An intimate setting with breathtaking views of the Aegean Sea. Featuring a champagne lounge and infinity pool with sunset vistas.",
      price: "2,199 SAR",
      nights: "7 Nights",
      days: "8 Days",
      book: "Book Now",
      back: "Back to Offers",
      amenities: {
        room: "Double Room",
        breakfast: "Breakfast Included",
        tax: "Tax Included"
      }
    },
    ar: {
      pageTitle: "رومانسية سانتوريني",
      hotelName1: "فندق ميستيك الفاخر",
      hotelName2: "أجنحة أندرونيس الفاخرة",
      hotelName3: "فندق جرايس سانتوريني",
      description1: "استمتع بأقصى درجات الفخامة في أجنحة الكهوف مع مسابح لا نهائية خاصة تطل على الكالديرا. مثالي للأزواج الباحثين عن الرومانسية والخصوصية.",
      description2: "انغمس في العمارة السيكلادية التقليدية مع وسائل الراحة الحديثة. كل جناح يوفر إطلالات خلابة على غروب الشمس وشرفات خاصة.",
      description3: "أجواء حميمة مع إطلالات خلابة على بحر إيجة. يضم صالة شامبانيا ومسبح لا نهائي مع مناظر غروب الشمس.",
      price: "2,199 ريال",
      nights: "٧ ليالي",
      days: "٨ أيام",
      book: "احجز الآن",
      back: "عودة إلى العروض",
      amenities: {
        room: "غرفة مزدوجة",
        breakfast: "شامل الفطور",
        tax: "شامل الضريبة"
      }
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6"
        >
          <div className="text-center md:col-span-2 mb-8">
            <h1 className="text-4xl font-tajawal font-bold text-primary">
              {text.pageTitle}
            </h1>
          </div>

          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            className="mb-6 md:col-span-2"
          >
            {text.back}
          </Button>

          {[
            { name: text.hotelName1, desc: text.description1, image: "/lovable-uploads/e355b54a-5a2b-4afc-ba44-ca075210361f.png" },
            { name: text.hotelName2, desc: text.description2, image: "/lovable-uploads/95472127-29a4-4561-97bd-2b160d70a083.png" },
            { name: text.hotelName3, desc: text.description3, image: "/lovable-uploads/e67d772c-6261-43b4-aaf8-ba5caaea2a73.png" }
          ].map((hotel, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="md:col-span-2 bg-white rounded-2xl overflow-hidden shadow-xl flex flex-col h-full"
            >
              <div className="h-[400px] overflow-hidden">
                <img 
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <h2 className="text-3xl font-tajawal font-bold">
                    {hotel.name}
                  </h2>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-6 mb-8">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-5 h-5" />
                    <span className="font-tajawal">{text.nights} / {text.days}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="w-5 h-5" />
                    <span className="font-tajawal">Santorini, Greece</span>
                  </div>
                </div>

                <p className="text-gray-600 font-tajawal text-lg leading-relaxed mb-8">
                  {hotel.desc}
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-2 text-gray-600">
                    <BedDouble className="w-5 h-5" />
                    <span className="font-tajawal">{text.amenities.room}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Coffee className="w-5 h-5" />
                    <span className="font-tajawal">{text.amenities.breakfast}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Receipt className="w-5 h-5" />
                    <span className="font-tajawal">{text.amenities.tax}</span>
                  </div>
                </div>

                <div className="mt-auto">
                  <div className="mb-8">
                    <p className="text-[#ea384c] font-tajawal text-3xl font-bold">
                      {text.price}
                    </p>
                  </div>

                  <Button 
                    onClick={() => navigate('/contact')}
                    className="w-full py-6 text-lg font-tajawal"
                  >
                    {text.book}
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </main>
    </div>
  );
};

export default SantoriniRomance;
