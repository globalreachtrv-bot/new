
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../App";

const AboutUs = () => {
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      title: "Fursan Najd Travel & Tourism",
      intro: "Fursan Najd Travel & Tourism is an officially licensed Saudi agency headquartered in Riyadh, established in 2015.",
      vision: "We embody the true essence of leadership and innovation in travel and tourism. Beyond the excellence of our programs, we distinguish ourselves through creativity, diversity, and comprehensive solutions in the travel and tourism industry.",
      services: "We leverage the finest tools to deliver exceptional services to our clients. Our extensive portfolio includes diverse tourism packages to remarkable destinations worldwide. We provide comprehensive travel and tourism services encompassing airline tickets, organized tour groups, hotel accommodations, educational tourism, medical tourism, cruise experiences, domestic tourism, and visa facilitation. Through our extensive network of global partners and agents, we make your travel experience seamless and effortless.",
      featuresTitle: "Why Choose Us",
      featuresSubtitle: "We are dedicated to exceeding our customers' expectations and ensuring their distinctive travel experiences",
      features: [
        {
          title: "24/7 Dedicated Support",
          description: "We offer comprehensive care and follow-up assistance in all circumstances, including flexible reservation modifications and continuous support and guidance, ensuring your journey with us is both enjoyable and comfortable."
        },
        {
          title: "Efficiency & Convenience",
          description: "We ensure swift and seamless issuance and delivery of electronic tickets using cutting-edge technological solutions."
        },
        {
          title: "Competitive Pricing",
          description: "Alongside our premium tourism programs and diverse services, we offer attractively priced packages that accommodate all budget categories of our valued customers."
        },
        {
          title: "Premium Services",
          description: "We deliver outstanding services for any destination of your choice, combining competitive pricing with exceptional benefits."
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
