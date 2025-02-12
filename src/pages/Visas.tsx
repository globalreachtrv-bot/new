
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Ticket } from "lucide-react";

const Visas = () => {
  const [isEnglish, setIsEnglish] = useState(false);

  const content = {
    en: {
      title: "Visa Services",
      subtitle: "Easy and fast visa processing for your travels",
      services: [
        {
          title: "Tourist Visa",
          description: "Visit visa for tourism purposes",
          price: "Starting from $80",
          duration: "Processing time: 3-5 working days"
        },
        {
          title: "Business Visa",
          description: "Business travel and meetings",
          price: "Starting from $150",
          duration: "Processing time: 5-7 working days"
        },
        {
          title: "Umrah Visa",
          description: "Religious visit to Makkah and Madinah",
          price: "Starting from $100",
          duration: "Processing time: 2-4 working days"
        }
      ]
    },
    ar: {
      title: "خدمات التأشيرات",
      subtitle: "معالجة سريعة وسهلة للتأشيرات",
      services: [
        {
          title: "تأشيرة سياحية",
          description: "تأشيرة زيارة لأغراض السياحة",
          price: "تبدأ من 300 ريال",
          duration: "وقت المعالجة: 3-5 أيام عمل"
        },
        {
          title: "تأشيرة عمل",
          description: "السفر للأعمال والاجتماعات",
          price: "تبدأ من 560 ريال",
          duration: "وقت المعالجة: 5-7 أيام عمل"
        },
        {
          title: "تأشيرة عمرة",
          description: "زيارة دينية لمكة المكرمة والمدينة المنورة",
          price: "تبدأ من 375 ريال",
          duration: "وقت المعالجة: 2-4 أيام عمل"
        }
      ]
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar isEnglish={isEnglish} setIsEnglish={setIsEnglish} />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-tajawal font-bold text-primary mb-4">
            {text.title}
          </h1>
          <p className="text-xl text-gray-600 font-tajawal">
            {text.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {text.services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                    <Ticket className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle className="font-tajawal">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 font-tajawal mb-2">{service.description}</p>
                  <p className="text-gray-600 font-tajawal mb-4">{service.duration}</p>
                  <p className="text-accent font-tajawal font-bold">{service.price}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Visas;
