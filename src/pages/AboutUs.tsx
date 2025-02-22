
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../App";

const AboutUs = () => {
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      title: "Fursan Najd Travel & Tourism",
      intro: "Fursan Najd Travel & Tourism is a Saudi official agency based in Riyadh, established in 2015",
      vision: "The true meaning of leadership and creativity in travel and tourism. The quality of our programs is not our only advantage, as we excel in innovation, diversity, and comprehensiveness in the travel and tourism sector.",
      services: "We have the best tools that help us provide the best services to our customers. We offer them a wide range of tourism program options to many distinctive destinations worldwide. We provide them with all integrated travel and tourism services, from airline tickets, organized tourist groups, hotels, educational tourism, medical tourism, cruises, domestic tourism, and visa issuance. Through our network of relationships and agents located around the world, your travel will be easier.",
      featuresTitle: "What Sets Us Apart",
      featuresSubtitle: "We strive to satisfy our customers and provide what makes them always distinguished",
      features: [
        {
          title: "24/7 Continuous Support",
          description: "Attention and follow-up to help you in all circumstances, with the ability to modify your reservations and provide constant support and advice, making your journey with us enjoyable and comfortable"
        },
        {
          title: "Speed and Ease",
          description: "Speed and ease in issuing and delivering electronic tickets through the latest technical methods"
        },
        {
          title: "Competitive Prices",
          description: "Along with the quality of our tourism programs and diverse services, we also offer distinctive packages of prices suitable for all categories of our customers' budgets"
        },
        {
          title: "Distinguished Services",
          description: "We provide you with distinguished services whatever your destination with competitive prices and advantages"
        }
      ]
    },
    ar: {
      title: "وكالة فرسان نجد للسفر والسياحة",
      intro: "وكالة فرسان نجد للسفر والسياحة وكالة سعودية رسمية مقرها مدينة الرياض و تأسست عام 2015",
      vision: "المعنى الحقيقي للريادة والإبداع في مجال السفر والسياحة فليست جودة برامجنا هي الميزة الوحيدة لنا فنحن نتميز بالابتكار والتنوع والشمولية في مجال السفر والسياحة",
      services: "لدينا أفضل الأدوات التى تساعدنا على تقديم أفضل الخدمات لعملائنا ونوفر لهم باقة واسعة من خيارات البرامج السياحية لوجهات عديدة ومتميزة في كافة أنحاء العالم ونقدم لهم جميع خدمات السفر والسياحة المتكاملة من تذاكر الطيران و المجموعات السياحية المنظمة والفنادق والسياحة التعليمية و السياحة العلاجية و الكروز والسياحة الداخلية و استخراج التأشيرات ومن خلال شبكة علاقاتنا ووكلائنا الموجودين في أنحاء العالم فإن سفرك سيكون أسهل.",
      featuresTitle: "ما يميزنا",
      featuresSubtitle: "نسعى جاهدين لارضاء عملاؤنا وتقديم ما يجعلهم دوما متميزين",
      features: [
        {
          title: "دعم متواصل علي مدار الساعة",
          description: "الأهتمام و المتابعة لمساعدتك فى كافة الظروف مع إمكانية تعديل حجوزاتك وتقديم الدعم والنصح الدائم مما يجعل من رحلتك معنا المتعة والراحة"
        },
        {
          title: "السرعة والسهولة",
          description: "السرعة و السهولة فى إصدار و إيصال التذاكر الألكترونية من خلال أحدث الأساليب التقينية."
        },
        {
          title: "أسعار تنافسية",
          description: "مع جودة برامجنا السياحية وخدماتنا المتنوعة نقدم ايضا باقات مميزة من الاسعار تناسب ميزانية جميع فئات عملاؤنا"
        },
        {
          title: "خدمات متميزة",
          description: "نوفر لك خدمات متميزة اي كانت وجهتك باسعار ومزايا تنافسية"
        }
      ]
    }
  };

  const text = isEnglish ? content.en : content.ar;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <img 
            src="/lovable-uploads/6f36f050-2dbc-4852-bbcb-49880bd8556e.png"
            alt={isEnglish ? "Fursan Najd Logo" : "شعار فرسان نجد"}
            className="mx-auto mb-8 h-32 w-auto"
          />
        </motion.div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          {/* About Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg shadow-lg p-8 mb-8"
          >
            <h1 className="text-3xl font-tajawal font-bold text-primary mb-6 text-center">
              {text.title}
            </h1>
            
            <div className="space-y-6 text-gray-600 font-tajawal text-lg leading-relaxed" dir={isEnglish ? "ltr" : "rtl"}>
              <p>{text.intro}</p>
              <p>{text.vision}</p>
              <p>{text.services}</p>
            </div>
          </motion.div>

          {/* Features Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg shadow-lg p-8"
          >
            <h2 className="text-2xl font-tajawal font-bold text-primary mb-8 text-center">
              {text.featuresTitle}
            </h2>
            <p className="text-gray-600 font-tajawal text-lg mb-8 text-center">
              {text.featuresSubtitle}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {text.features.map((feature, index) => (
                <div key={index} className="p-6 bg-gray-50 rounded-lg">
                  <h3 className={`text-xl font-tajawal font-bold text-primary mb-4 ${isEnglish ? "text-left" : "text-right"}`}>
                    {feature.title}
                  </h3>
                  <p className={`text-gray-600 font-tajawal ${isEnglish ? "text-left" : "text-right"}`}>
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default AboutUs;
