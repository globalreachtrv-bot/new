import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../App";
import ContactForm from "@/components/forms/ContactForm";
import { HotelGrid } from "@/components/hotels/HotelGrid";
import { PromotionalBanner } from "@/components/announcements/PromotionalBanner";

const Contact = () => {
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      title: "London Joy",
      subtitle: "7 Days in the City of Fog",
      formTitle: "Send us a message",
      bookNow: "Book Now",
      promotionalText: "Special Honeymoon Offers | Luxury Suites with Private Pools | Romantic Sunset Views | All-Inclusive Packages | Save up to 25% on Early Bookings",
      hotels: [
        {
          title: "The Cumberland Hotel London",
          stars: 5,
          description: "7 Days - 6 Nights\nArrival and departure included\nDouble Room for Two\nBreakfast included\nTax included\nPrice: ",
          price: "7,000 SAR",
          images: [
            "/lovable-uploads/990eb21b-9a7d-4024-9bf9-2cd329f4c6dd.png",
            "/lovable-uploads/e5b85a13-4aef-4f86-aa3a-bd5605bd7076.png"
          ]
        },
        {
          title: "Royal Garden Hotel",
          stars: 5,
          description: "7 Days - 6 Nights\nArrival and departure included\nDouble Room for Two\nBreakfast included\nTax included\nPrice: ",
          price: "7,000 SAR",
          images: [
            "/lovable-uploads/628b7be9-f599-450d-867f-a98f177842e5.png",
            "/lovable-uploads/e355b54a-5a2b-4afc-ba44-ca075210361f.png"
          ]
        },
        {
          title: "Grace Hotel Santorini",
          stars: 5,
          description: "7 Nights - 8 Days\nArrival and departure included\nDeluxe Suite with Private Pool\nBreakfast included\nComplete honeymoon program\nPrice: ",
          price: "14,000 SAR",
          images: [
            "/lovable-uploads/e4ad6768-ca93-4b09-a6e6-7950a0f773b3.png",
            "/lovable-uploads/81a54cd0-79fb-48e7-8a8c-1195a4bae151.png"
          ]
        },
        {
          title: "Andronis Luxury Suites",
          stars: 5,
          description: "7 Nights - 8 Days\nArrival and departure included\nLuxury Suite with Infinity Pool\nBreakfast included\nComplete honeymoon program\nPrice: ",
          price: "14,000 SAR",
          images: [
            "/lovable-uploads/81a54cd0-79fb-48e7-8a8c-1195a4bae151.png",
            "/lovable-uploads/e4ad6768-ca93-4b09-a6e6-7950a0f773b3.png"
          ]
        }
      ]
    },
    ar: {
      title: "متعة لندن",
      subtitle: "7 أيام في مدينة الضباب",
      formTitle: "أرسل لنا رسالة",
      bookNow: "احجز الآن",
      promotionalText: "عروض شهر عسل خاصة | أجنحة فاخرة مع مسابح خاصة | إطلالات غروب رومانسية | باقات شاملة | وفر حتى 25% على الحجوزات المبكرة",
      hotels: [
        {
          title: "فندق كمبرلاند لندن",
          stars: 5,
          description: "7 أيام - 6 ليالي\nشامل الاستقبال والتوديع\nغرفة دبل لشخصين\nشامل الإفطار\nشامل الضريبة\nالسعر: ",
          price: "7,000 ريال",
          images: [
            "/lovable-uploads/990eb21b-9a7d-4024-9bf9-2cd329f4c6dd.png",
            "/lovable-uploads/e5b85a13-4aef-4f86-aa3a-bd5605bd7076.png"
          ]
        },
        {
          title: "فندق رويال جاردن",
          stars: 5,
          description: "7 أيام - 6 ليالي\nشامل الاستقبال والتوديع\nغرفة دبل لشخصين\nشامل الإفطار\nشامل الضريبة\nالسعر: ",
          price: "7,000 ريال",
          images: [
            "/lovable-uploads/628b7be9-f599-450d-867f-a98f177842e5.png",
            "/lovable-uploads/e355b54a-5a2b-4afc-ba44-ca075210361f.png"
          ]
        },
        {
          title: "منتجع Grace Hotel Santorini",
          stars: 5,
          description: "7 ليالي - 8 أيام\nشامل الاستقبال والتوديع\nجناح ديلوكس مع مسبح خاص\nشامل الإفطار\nبرنامج شهر عسل متكامل\nالسعر: ",
          price: "14,000 ريال",
          images: [
            "/lovable-uploads/e4ad6768-ca93-4b09-a6e6-7950a0f773b3.png",
            "/lovable-uploads/81a54cd0-79fb-48e7-8a8c-1195a4bae151.png"
          ]
        },
        {
          title: "منتجع Andronis Luxury Suites",
          stars: 5,
          description: "7 ليالي - 8 أيام\nشامل الاستقبال والتوديع\nجناح فاخر مع مسبح لا نهائي\nشامل الإفطار\nبرنامج شهر عسل متكامل\nالسعر: ",
          price: "14,000 ريال",
          images: [
            "/lovable-uploads/81a54cd0-79fb-48e7-8a8c-1195a4bae151.png",
            "/lovable-uploads/e4ad6768-ca93-4b09-a6e6-7950a0f773b3.png"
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

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed"
      style={{ 
        backgroundImage: 'url(/lovable-uploads/3cd0947e-9599-49e4-9bce-d062801a006b.png)',
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        backgroundBlendMode: 'overlay'
      }}
    >
      <PromotionalBanner text={text.promotionalText} />
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-primary font-tajawal mb-4">
            {text.title}
          </h1>
          <p className="text-lg md:text-xl text-gray-700 font-tajawal">
            {text.subtitle}
          </p>
        </motion.div>

        <HotelGrid 
          hotels={text.hotels}
          onBookNow={handleBookNow}
          bookNowText={text.bookNow}
        />

        <div id="contact-form" className="max-w-2xl mx-auto bg-white/95 p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold font-tajawal text-center mb-6">{text.formTitle}</h2>
          <ContactForm />
        </div>
      </main>
    </div>
  );
};

export default Contact;
