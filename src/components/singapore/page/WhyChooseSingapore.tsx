import { useContext } from "react";
import { LanguageContext } from "../../../context/LanguageContext";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Hotel, CalendarDays, Car, Coffee, Sparkles } from "lucide-react";

export const WhyChooseSingapore = () => {
  const { isEnglish } = useContext(LanguageContext);

  const features = [
    {
      icon: <MapPin className="h-6 w-6" />,
      title: isEnglish ? "City Exploration" : "استكشاف المدينة",
      description: isEnglish 
        ? "Discover Singapore's iconic attractions and hidden gems" 
        : "اكتشف معالم سنغافورة الشهيرة والأماكن الخفية الرائعة"
    },
    {
      icon: <Hotel className="h-6 w-6" />,
      title: isEnglish ? "Luxury Accommodations" : "إقامة فاخرة",
      description: isEnglish 
        ? "Stay in carefully selected 5-star hotels with excellent service" 
        : "إقامة في فنادق 5 نجوم مختارة بعناية مع خدمة ممتازة"
    },
    {
      icon: <CalendarDays className="h-6 w-6" />,
      title: isEnglish ? "Flexible Durations" : "مدد مرنة",
      description: isEnglish 
        ? "Choose the package duration that fits your travel plans" 
        : "اختر مدة الباقة التي تناسب خطط سفرك"
    },
    {
      icon: <Car className="h-6 w-6" />,
      title: isEnglish ? "Transportation Included" : "المواصلات مشمولة",
      description: isEnglish 
        ? "Enjoy hassle-free transportation throughout your stay" 
        : "استمتع بمواصلات مريحة طوال فترة إقامتك"
    },
    {
      icon: <Coffee className="h-6 w-6" />,
      title: isEnglish ? "Daily Breakfast" : "إفطار يومي",
      description: isEnglish 
        ? "Start your day with delicious breakfast options" 
        : "ابدأ يومك بخيارات إفطار شهية"
    },
    {
      icon: <Sparkles className="h-6 w-6" />,
      title: isEnglish ? "Special Experiences" : "تجارب خاصة",
      description: isEnglish 
        ? "Exclusive activities and experiences included in your package" 
        : "أنشطة وتجارب حصرية مشمولة في باقتك"
    }
  ];

  return (
    <div className="mb-12 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-tajawal mb-4">
          {isEnglish ? "Why Choose Singapore?" : "لماذا سنغافورة؟"}
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-[#33C3F0] to-[#6366F1] mx-auto mb-6 rounded-full"></div>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto font-tajawal">
          {isEnglish 
            ? "Singapore offers a perfect blend of modernity, culture, and natural beauty. Our packages are designed to showcase the best of this amazing destination."
            : "تقدم سنغافورة مزيجًا مثاليًا من الحداثة والثقافة والجمال الطبيعي. صممنا باقاتنا لإظهار أفضل ما في هذه الوجهة المذهلة."}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-[#33C3F0]/20 to-[#6366F1]/20 rounded-full flex items-center justify-center mb-4">
                <div className="text-[#33C3F0]">{feature.icon}</div>
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-800 font-tajawal">{feature.title}</h3>
              <p className="text-gray-600 font-tajawal">{feature.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
