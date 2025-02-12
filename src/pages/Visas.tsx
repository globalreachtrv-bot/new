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
          title: "USA Visa",
          description: "Tourist and business visas for the United States",
          price: "Starting from $160",
          duration: "Processing time: 3-5 working days",
          image: "https://images.unsplash.com/photo-1508433957232-3107f5fd5995?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "Schengen Visa",
          description: "European Union Schengen visa for multiple countries",
          price: "Starting from $80",
          duration: "Processing time: 10-15 working days",
          image: "https://images.unsplash.com/photo-1542379950-b3fc716c16f1?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "UK Visa",
          description: "United Kingdom visitor and business visas",
          price: "Starting from $120",
          duration: "Processing time: 5-7 working days",
          image: "https://images.unsplash.com/photo-1543799382-9a0208331ef7?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "Canada Visa",
          description: "Tourist and business visas for Canada",
          price: "Starting from $100",
          duration: "Processing time: 10-12 working days",
          image: "https://images.unsplash.com/photo-1533131723471-633b443f58a1?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "Japan Visa",
          description: "Tourist and cultural exchange visas for Japan",
          price: "Starting from $40",
          duration: "Processing time: 5-7 working days",
          image: "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "Russia Visa",
          description: "Tourist and business visas for Russia",
          price: "Starting from $90",
          duration: "Processing time: 8-10 working days",
          image: "https://images.unsplash.com/photo-1547448415-e9f5b28e570d?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "India Visa",
          description: "Tourist and e-visa services for India",
          price: "Starting from $25",
          duration: "Processing time: 3-4 working days",
          image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "Ethiopia Visa",
          description: "Tourist and business visas for Ethiopia",
          price: "Starting from $52",
          duration: "Processing time: 3-5 working days",
          image: "https://images.unsplash.com/photo-1576615278693-f8e095e37e01?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "Mongolia Visa",
          description: "Tourist and cultural visas for Mongolia",
          price: "Starting from $60",
          duration: "Processing time: 5-7 working days",
          image: "https://images.unsplash.com/photo-1533294455009-a77b7557d2d1?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "Dubai Visa",
          description: "Resident visa services for Dubai",
          price: "Starting from $90",
          duration: "Processing time: 2-3 working days",
          image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "Algeria Visa",
          description: "Tourist and business visas for Algeria",
          price: "Starting from $85",
          duration: "Processing time: 7-10 working days",
          image: "https://images.unsplash.com/photo-1584119164255-c89c2c5e8945?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "Vietnam Visa",
          description: "Tourist and business visas for Vietnam",
          price: "Starting from $25",
          duration: "Processing time: 3-5 working days",
          image: "https://images.unsplash.com/photo-1557750255-c76072a7aad1?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "China Visa",
          description: "Tourist and business visas for China",
          price: "Starting from $140",
          duration: "Processing time: 4-6 working days",
          image: "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?auto=format&fit=crop&w=800&q=80"
        }
      ]
    },
    ar: {
      title: "خدمات التأشيرات",
      subtitle: "معالجة سريعة وسهلة للتأشيرات",
      services: [
        {
          title: "تأشيرة أمريكا",
          description: "تأشيرات سياحية وتجارية للولايات المتحدة",
          price: "تبدأ من 600 ريال",
          duration: "وقت المعالجة: 3-5 أيام عمل",
          image: "https://images.unsplash.com/photo-1508433957232-3107f5fd5995?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "تأشيرة شنغن",
          description: "تأشيرة شنغن الأوروبية لعدة دول",
          price: "تبدأ من 300 ريال",
          duration: "وقت المعالجة: 10-15 يوم عمل",
          image: "https://images.unsplash.com/photo-1542379950-b3fc716c16f1?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "تأشيرة بريطانيا",
          description: "تأشيرات زيارة وأعمال للمملكة المتحدة",
          price: "تبدأ من 450 ريال",
          duration: "وقت المعالجة: 5-7 أيام عمل",
          image: "https://images.unsplash.com/photo-1543799382-9a0208331ef7?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "تأشيرة كندا",
          description: "تأشيرات سياحية وتجارية لكندا",
          price: "تبدأ من 375 ريال",
          duration: "وقت المعالجة: 10-12 يوم عمل",
          image: "https://images.unsplash.com/photo-1533131723471-633b443f58a1?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "تأشيرة اليابان",
          description: "تأشيرات سياحية وتبادل ثقافي لليابان",
          price: "تبدأ من 150 ريال",
          duration: "وقت المعالجة: 5-7 أيام عمل",
          image: "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "تأشيرة روسيا",
          description: "تأشيرات سياحية وتجارية لروسيا",
          price: "تبدأ من 340 ريال",
          duration: "وقت المعالجة: 8-10 أيام عمل",
          image: "https://images.unsplash.com/photo-1547448415-e9f5b28e570d?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "تأشيرة الهند",
          description: "تأشيرات سياحية وإلكترونية للهند",
          price: "تبدأ من 95 ريال",
          duration: "وقت المعالجة: 3-4 أيام عمل",
          image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "تأشيرة إثيوبيا",
          description: "تأشيرات سياحية وتجارية لإثيوبيا",
          price: "تبدأ من 195 ريال",
          duration: "وقت المعالجة: 3-5 أيام عمل",
          image: "https://images.unsplash.com/photo-1576615278693-f8e095e37e01?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "تأشيرة منغوليا",
          description: "تأشيرات سياحية وثقافية لمنغوليا",
          price: "تبدأ من 225 ريال",
          duration: "وقت المعالجة: 5-7 أيام عمل",
          image: "https://images.unsplash.com/photo-1533294455009-a77b7557d2d1?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "تأشيرة دبي",
          description: "خدمات تأشيرات الإقامة في دبي",
          price: "تبدأ من 340 ريال",
          duration: "وقت المعالجة: 2-3 أيام عمل",
          image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "تأشيرة الجزائر",
          description: "تأشيرات سياحية وتجارية للجزائر",
          price: "تبدأ من 320 ريال",
          duration: "وقت المعالجة: 7-10 أيام عمل",
          image: "https://images.unsplash.com/photo-1584119164255-c89c2c5e8945?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "تأشيرة فيتنام",
          description: "تأشيرات سياحية وتجارية لفيتنام",
          price: "تبدأ من 95 ريال",
          duration: "وقت المعالجة: 3-5 أيام عمل",
          image: "https://images.unsplash.com/photo-1557750255-c76072a7aad1?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "تأشيرة الصين",
          description: "تأشيرات سياحية وتجارية للصين",
          price: "تبدأ من 525 ريال",
          duration: "وقت المعالجة: 4-6 أيام عمل",
          image: "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?auto=format&fit=crop&w=800&q=80"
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
                <div className="h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover rounded-t-lg"
                  />
                </div>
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
