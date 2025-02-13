import { useContext } from "react";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Ticket } from "lucide-react";
import { LanguageContext } from "../App";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

const Visas = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const content = {
    en: {
      title: "Visa Services",
      subtitle: "Easy and fast visa processing for your travels",
      services: [
        {
          title: "USA Visa",
          description: "Tourist and business visas for the United States",
          price: "Starting from 950 SAR",
          duration: "Processing time: 3-5 working days",
          image: "/lovable-uploads/ff80ae30-f5d4-436e-8f6f-3b7840a12827.png",
          slug: "usa-visa"
        },
        {
          title: "UK Visa",
          description: "United Kingdom visitor and business visas",
          price: "Starting from $120",
          duration: "Processing time: 5-7 working days",
          image: "/lovable-uploads/9f6bca0e-1f06-440f-bdb4-6c96af346d0b.png",
          slug: "uk-visa"
        },
        {
          title: "Schengen Visa",
          description: "European Union Schengen visa for multiple countries",
          price: "Starting from $80",
          duration: "Processing time: 10-15 working days",
          image: "/lovable-uploads/f988a8a5-9e28-4d50-92b8-c9f09da495a3.png",
          slug: "schengen-visa"
        },
        {
          title: "Russia Visa",
          description: "Tourist and business visas for Russia",
          price: "Starting from $90",
          duration: "Processing time: 8-10 working days",
          image: "/lovable-uploads/6fd70324-a0c6-4f15-b7ec-ad63441f5f36.png",
          slug: "russia-visa"
        },
        {
          title: "China Visa",
          description: "Tourist and business visas for China",
          price: "Starting from $140",
          duration: "Processing time: 4-6 working days",
          image: "/lovable-uploads/5a729eac-7f63-4e3d-8fa5-85adf53721f2.png",
          slug: "china-visa"
        },
        {
          title: "Algeria Visa",
          description: "Tourist and business visas for Algeria",
          price: "Starting from $85",
          duration: "Processing time: 7-10 working days",
          image: "/lovable-uploads/75d3615f-19af-4a6a-8264-eb7f320a6c56.png",
          slug: "algeria-visa"
        },
        {
          title: "Canada Visa",
          description: "Tourist and business visas for Canada",
          price: "Starting from $100",
          duration: "Processing time: 10-12 working days",
          image: "/lovable-uploads/105b474f-422f-405a-8bb9-dacc9e663552.png",
          slug: "canada-visa"
        },
        {
          title: "Japan Visa",
          description: "Tourist and cultural exchange visas for Japan",
          price: "Starting from $40",
          duration: "Processing time: 5-7 working days",
          image: "/lovable-uploads/db28a811-a1c1-4818-b956-e5bd8073e10c.png",
          slug: "japan-visa"
        },
        {
          title: "India Visa",
          description: "Tourist and e-visa services for India",
          price: "Starting from $25",
          duration: "Processing time: 3-4 working days",
          image: "/lovable-uploads/ddde9b5b-1487-41f9-aa19-3ca022af81f2.png",
          slug: "india-visa"
        },
        {
          title: "Vietnam Visa",
          description: "Tourist and business visas for Vietnam",
          price: "Starting from $25",
          duration: "Processing time: 3-5 working days",
          image: "/lovable-uploads/bf2bd9be-44d7-4a86-81a5-14be3ea526b6.png",
          slug: "vietnam-visa"
        },
        {
          title: "Ethiopia Visa",
          description: "Tourist and business visas for Ethiopia",
          price: "Starting from $52",
          duration: "Processing time: 3-5 working days",
          image: "/lovable-uploads/e355b54a-5a2b-4afc-ba44-ca075210361f.png",
          slug: "ethiopia-visa"
        },
        {
          title: "Mongolia Visa",
          description: "Tourist and cultural visas for Mongolia",
          price: "Starting from $60",
          duration: "Processing time: 5-7 working days",
          image: "/lovable-uploads/e9a084bc-abe2-4049-ad62-a149fb1ca7b5.png",
          slug: "mongolia-visa"
        },
        {
          title: "Dubai Visa",
          description: "Resident visa services for Dubai",
          price: "Starting from $90",
          duration: "Processing time: 2-3 working days",
          image: "/lovable-uploads/6c6fb04a-62d7-4ab4-8432-bb3200f4c947.png",
          slug: "dubai-visa"
        },
        {
          title: "Brazil Visa",
          description: "Tourist and business visas for Brazil",
          price: "Starting from $45",
          duration: "Processing time: 5-7 working days",
          image: "/lovable-uploads/81a54cd0-79fb-48e7-8a8c-1195a4bae151.png",
          slug: "brazil-visa"
        },
        {
          title: "Congo Visa",
          description: "Tourist and business visas for Congo",
          price: "Starting from $70",
          duration: "Processing time: 7-10 working days",
          image: "https://images.unsplash.com/photo-1501286353178-1ec881214838?auto=format&fit=crop&w=800&q=80",
          slug: "congo-visa"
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
          price: "تبدأ من 950 ريال",
          duration: "وقت المعالجة: 3-5 أيام عمل",
          image: "/lovable-uploads/ff80ae30-f5d4-436e-8f6f-3b7840a12827.png",
          slug: "تأشيرة-أمريكا"
        },
        {
          title: "تأشيرة بريطانيا",
          description: "تأشيرات زيارة وأعمال للمملكة المتحدة",
          price: "تبدأ من 450 ريال",
          duration: "وقت المعالجة: 5-7 أيام عمل",
          image: "/lovable-uploads/9f6bca0e-1f06-440f-bdb4-6c96af346d0b.png",
          slug: "تأشيرة-بريطانيا"
        },
        {
          title: "تأشيرة شنغن",
          description: "تأشيرة شنغن الأوروبية لعدة دول",
          price: "تبدأ من 300 ريال",
          duration: "وقت المعالجة: 10-15 يوم عمل",
          image: "/lovable-uploads/f988a8a5-9e28-4d50-92b8-c9f09da495a3.png",
          slug: "تأشيرة-شنغن"
        },
        {
          title: "تأشيرة روسيا",
          description: "تأشيرات سياحية وتجارية لروسيا",
          price: "تبدأ من 340 ريال",
          duration: "وقت المعالجة: 8-10 أيام عمل",
          image: "/lovable-uploads/6fd70324-a0c6-4f15-b7ec-ad63441f5f36.png",
          slug: "تأشيرة-روسيا"
        },
        {
          title: "تأشيرة الصين",
          description: "تأشيرات سياحية وتجارية للصين",
          price: "تبدأ من 525 ريال",
          duration: "وقت المعالجة: 4-6 أيام عمل",
          image: "/lovable-uploads/5a729eac-7f63-4e3d-8fa5-85adf53721f2.png",
          slug: "تأشيرة-الصين"
        },
        {
          title: "تأشيرة الجزائر",
          description: "تأشيرات سياحية وتجارية للجزائر",
          price: "تبدأ من 320 ريال",
          duration: "وقت المعالجة: 7-10 أيام عمل",
          image: "/lovable-uploads/75d3615f-19af-4a6a-8264-eb7f320a6c56.png",
          slug: "تأشيرة-الجزائر"
        },
        {
          title: "تأشيرة كندا",
          description: "تأشيرات سياحية وتجارية لكندا",
          price: "تبدأ من 375 ريال",
          duration: "وقت المعالجة: 10-12 يوم عمل",
          image: "/lovable-uploads/105b474f-422f-405a-8bb9-dacc9e663552.png",
          slug: "تأشيرة-كندا"
        },
        {
          title: "تأشيرة اليابان",
          description: "تأشيرات سياحية وتبادل ثقافي لليابان",
          price: "تبدأ من 150 ريال",
          duration: "وقت المعالجة: 5-7 أيام عمل",
          image: "/lovable-uploads/db28a811-a1c1-4818-b956-e5bd8073e10c.png",
          slug: "تأشيرة-اليابان"
        },
        {
          title: "تأشيرة الهند",
          description: "تأشيرات سياحية وإلكترونية للهند",
          price: "تبدأ من 95 ريال",
          duration: "وقت المعالجة: 3-4 أيام عمل",
          image: "/lovable-uploads/ddde9b5b-1487-41f9-aa19-3ca022af81f2.png",
          slug: "تأشيرة-الهند"
        },
        {
          title: "تأشيرة فيتنام",
          description: "تأشيرات سياحية وتجارية لفيتنام",
          price: "تبدأ من 95 ريال",
          duration: "وقت المعالجة: 3-5 أيام عمل",
          image: "/lovable-uploads/bf2bd9be-44d7-4a86-81a5-14be3ea526b6.png",
          slug: "تأشيرة-فيتنام"
        },
        {
          title: "تأشيرة إثيوبيا",
          description: "تأشيرات سياحية وتجارية لإثيوبيا",
          price: "تبدأ من 195 ريال",
          duration: "وقت المعالجة: 3-5 أيام عمل",
          image: "/lovable-uploads/e355b54a-5a2b-4afc-ba44-ca075210361f.png",
          slug: "تأشيرة-إثيوبيا"
        },
        {
          title: "تأشيرة منغوليا",
          description: "تأشيرات سياحية وثقافية لمنغوليا",
          price: "تبدأ من 225 ريال",
          duration: "وقت المعالجة: 5-7 أيام عمل",
          image: "/lovable-uploads/e9a084bc-abe2-4049-ad62-a149fb1ca7b5.png",
          slug: "تأشيرة-منغوليا"
        },
        {
          title: "تأشيرة دبي",
          description: "خدمات تأشيرات الإقامة في دبي",
          price: "تبدأ من 340 ريال",
          duration: "وقت المعالجة: 2-3 أيام عمل",
          image: "/lovable-uploads/6c6fb04a-62d7-4ab4-8432-bb3200f4c947.png",
          slug: "تأشيرة-دبي"
        },
        {
          title: "تأشيرة البرازيل",
          description: "تأشيرات سياحية وتجارية للبرازيل",
          price: "تبدأ من 170 ريال",
          duration: "وقت المعالجة: 5-7 أيام عمل",
          image: "/lovable-uploads/81a54cd0-79fb-48e7-8a8c-1195a4bae151.png",
          slug: "تأشيرة-البرازيل"
        },
        {
          title: "تأشيرة الكونغو",
          description: "تأشيرات سياحية وتجارية للكونغو",
          price: "تبدأ من 260 ريال",
          duration: "وقت المعالجة: 7-10 أيام عمل",
          image: "https://images.unsplash.com/photo-1501286353178-1ec881214838?auto=format&fit=crop&w=800&q=80",
          slug: "تأشيرة-الكونغو"
        }
      ]
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  const handleVisaCardClick = (visaTitle: string, slug: string) => {
    navigate(`/visas/${slug}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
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
              onClick={() => handleVisaCardClick(service.title, service.slug)}
              className={cn(
                "cursor-pointer transform transition-transform hover:scale-105",
                (service.title === "USA Visa" || service.title === "تأشيرة أمريكا") && "col-span-1 md:col-span-2 lg:col-span-3"
              )}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <div className={cn(
                  "h-48 overflow-hidden",
                  (service.title === "USA Visa" || service.title === "تأشيرة أمريكا") && "h-64"
                )}>
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover rounded-t-lg"
                  />
                </div>
                <CardHeader>
                  <div className={cn(
                    "w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4",
                    (service.title === "USA Visa" || service.title === "تأشيرة أمريكا") && "w-16 h-16"
                  )}>
                    <Ticket className={cn(
                      "w-6 h-6 text-accent",
                      (service.title === "USA Visa" || service.title === "تأشيرة أمريكا") && "w-8 h-8"
                    )} />
                  </div>
                  <CardTitle className={cn(
                    "font-tajawal",
                    (service.title === "USA Visa" || service.title === "تأشيرة أمريكا") && "text-2xl text-[#ea384c]"
                  )}>
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 font-tajawal mb-2">{service.description}</p>
                  <p className="text-gray-600 font-tajawal mb-4">{service.duration}</p>
                  <p className={cn(
                    "text-accent font-tajawal font-bold",
                    (service.title === "USA Visa" || service.title === "تأشيرة أمريكا") && "text-[#ea384c] text-lg"
                  )}>
                    {service.price}
                  </p>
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
