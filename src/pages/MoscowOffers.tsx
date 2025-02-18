
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Star, Calendar, BedDouble, Coffee, Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const MoscowOffers = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const handleBookNow = () => {
    toast.success(isEnglish ? "Booking request sent!" : "تم إرسال طلب الحجز!");
    navigate('/contact');
  };

  const content = {
    en: {
      pageTitle: "Magic of Moscow",
      tourDescription: "Experience the magic of Moscow with our exclusive 10-day luxury tour package. Explore iconic landmarks, enjoy traditional Russian cuisine, and immerse yourself in the rich cultural heritage. Our carefully curated package includes luxury accommodations, guided tours, and unforgettable experiences.",
      hotels: [
        {
          title: "Moscow Marriott Royal Aurora Hotel",
          stars: 5,
          description: "Located in the heart of Moscow with luxury rooms offering stunning city views. Featuring gourmet restaurants and premium spa facilities for an unforgettable stay.",
          price: "1,200 SAR",
          nights: "9 Nights",
          days: "10 Days",
          room: "Deluxe Room",
          breakfast: "Breakfast Included",
          tax: "Tax Included",
          image: "https://images.unsplash.com/photo-1470813740244-df37b8c1edcb"
        },
        {
          title: "Ritz-Carlton Moscow",
          stars: 5,
          description: "Overlooking the Red Square with a rooftop terrace offering panoramic views. Experience luxury with Michelin-starred dining and world-class amenities.",
          price: "1,500 SAR",
          nights: "9 Nights",
          days: "10 Days",
          room: "Premium Suite",
          breakfast: "Breakfast Included",
          tax: "Tax Included",
          image: "https://images.unsplash.com/photo-1458668383970-8ddd3927deed"
        },
        {
          title: "Four Seasons Hotel Moscow",
          stars: 5,
          description: "Historic building near Kremlin with indoor pool and luxury spa. Experience authentic Russian hospitality in the heart of Moscow.",
          price: "1,300 SAR",
          nights: "9 Nights",
          days: "10 Days",
          room: "Luxury Room",
          breakfast: "Breakfast Included",
          tax: "Tax Included",
          image: "https://images.unsplash.com/photo-1472396961693-142e6e269027"
        },
        {
          title: "Lotte Hotel Moscow",
          stars: 5,
          description: "Modern luxury in the city center featuring Japanese and European restaurants and a premium wellness center.",
          price: "1,100 SAR",
          nights: "9 Nights",
          days: "10 Days",
          room: "Executive Room",
          breakfast: "Breakfast Included",
          tax: "Tax Included",
          image: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86"
        }
      ]
    },
    ar: {
      pageTitle: "سحر موسكو",
      tourDescription: "استمتع بسحر موسكو مع باقتنا السياحية الفاخرة لمدة 10 أيام. قم بزيارة المعالم الشهيرة، وتذوق المأكولات الروسية التقليدية، وانغمس في التراث الثقافي الغني. تشمل باقتنا المختارة بعناية إقامة فاخرة وجولات مع مرشد سياحي وتجارب لا تُنسى.",
      hotels: [
        {
          title: "فندق ماريوت رويال أورورا موسكو",
          stars: 5,
          description: "يقع في قلب موسكو مع غرف فاخرة تطل على المدينة. يضم مطاعم راقية ومرافق سبا متميزة لإقامة لا تُنسى.",
          price: "1,200 ريال",
          nights: "٩ ليالي",
          days: "١٠ أيام",
          room: "غرفة ديلوكس",
          breakfast: "شامل الفطار",
          tax: "شامل الضريبة",
          image: "https://images.unsplash.com/photo-1470813740244-df37b8c1edcb"
        },
        {
          title: "ريتز كارلتون موسكو",
          stars: 5,
          description: "يطل على الساحة الحمراء مع تراس على السطح يوفر إطلالات بانورامية. استمتع بالفخامة مع مطعم حائز على نجمة ميشلان ومرافق عالمية المستوى.",
          price: "1,500 ريال",
          nights: "٩ ليالي",
          days: "١٠ أيام",
          room: "جناح بريميوم",
          breakfast: "شامل الفطار",
          tax: "شامل الضريبة",
          image: "https://images.unsplash.com/photo-1458668383970-8ddd3927deed"
        },
        {
          title: "فندق فور سيزونز موسكو",
          stars: 5,
          description: "مبنى تاريخي بالقرب من الكرملين مع حمام سباحة داخلي وسبا فاخر. استمتع بالضيافة الروسية الأصيلة في قلب موسكو.",
          price: "1,300 ريال",
          nights: "٩ ليالي",
          days: "١٠ أيام",
          room: "غرفة فاخرة",
          breakfast: "شامل الفطار",
          tax: "شامل الضريبة",
          image: "https://images.unsplash.com/photo-1472396961693-142e6e269027"
        },
        {
          title: "فندق لوت موسكو",
          stars: 5,
          description: "فخامة عصرية في وسط المدينة تضم مطاعم يابانية وأوروبية ومركز عافية متميز.",
          price: "1,100 ريال",
          nights: "٩ ليالي",
          days: "١٠ أيام",
          room: "غرفة تنفيذية",
          breakfast: "شامل الفطار",
          tax: "شامل الضريبة",
          image: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86"
        }
      ]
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
          className="max-w-7xl mx-auto"
        >
          <div className="text-center mb-12">
            <h1 className="text-4xl font-tajawal font-bold text-primary mb-6">
              {text.pageTitle}
            </h1>
            <p className="text-lg text-gray-700 font-tajawal leading-relaxed max-w-4xl mx-auto">
              {text.tourDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {text.hotels.map((hotel, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-xl"
              >
                <div className="h-[150px] overflow-hidden">
                  <img 
                    src={hotel.image}
                    alt={hotel.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-4">
                  <div className="flex flex-wrap items-center gap-1 mb-2">
                    <h2 className="text-base font-tajawal font-bold">
                      {hotel.title}
                    </h2>
                    <div className="flex items-center gap-0.5">
                      {[...Array(hotel.stars)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>

                  <p className="text-gray-600 font-tajawal text-xs mb-3 line-clamp-3">
                    {hotel.description}
                  </p>

                  <div className="space-y-1.5 mb-3">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="w-3 h-3" />
                      <span className="text-xs font-tajawal">{hotel.nights}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <BedDouble className="w-3 h-3" />
                      <span className="text-xs font-tajawal">{hotel.room}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Coffee className="w-3 h-3" />
                      <span className="text-xs font-tajawal">{hotel.breakfast}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Receipt className="w-3 h-3" />
                      <span className="text-xs font-tajawal">{hotel.tax}</span>
                    </div>
                  </div>

                  <div className="mb-3">
                    <p className="text-[#ea384c] font-tajawal text-lg font-bold">
                      {hotel.price}
                    </p>
                  </div>

                  <Button 
                    onClick={handleBookNow}
                    className="w-full py-1.5 text-xs font-tajawal"
                  >
                    {isEnglish ? "Book Now" : "احجز الآن"}
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default MoscowOffers;
