
import { Navbar } from "@/components/Navbar";
import { MoscowHeader } from "@/components/moscow/MoscowHeader";
import { MoscowHotelsGrid } from "@/components/moscow/MoscowHotelsGrid";
import { MoscowHotelBookingForm } from "@/components/moscow/MoscowHotelBookingForm";
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { motion } from "framer-motion";

const MoscowOffers = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedHotel, setSelectedHotel] = useState<{ title: string; price: string } | null>(null);

  const hotels = [
    {
      title: isEnglish ? "St. Regis Moscow Nikolskaya" : "فندق سانت ريجيس موسكو نيكولسكايا",
      stars: 5,
      description: isEnglish 
        ? "5 Days\nDeluxe Room\nBreakfast for Two\nTax Included" 
        : "٥ أيام\nغرفة ديلوكس\nشامل الافطار لشخصين\nشامل الضريبة",
      image: "/lovable-uploads/93ccb194-adbd-4192-b9b8-21145160620a.png",
      price: isEnglish ? "7962 SAR" : "7962 ريال"
    },
    {
      title: isEnglish ? "Savoy Hotel Moscow" : "فندق سافوي",
      stars: 5,
      description: isEnglish 
        ? "5 Days\nDeluxe Room\nBreakfast for Two\nTax Included" 
        : "٥ أيام\nغرفة ديلوكس\nشامل الافطار لشخصين\nشامل الضريبة",
      image: "/lovable-uploads/6c1eb1a7-0e34-446d-9bf7-1730becbab39.png",
      price: isEnglish ? "4386 SAR" : "4386 ريال"
    },
    {
      title: isEnglish ? "Baltschug Kempinski Moscow" : "فندق بالتشوغ كيمبينسكي موسكو",
      stars: 5,
      description: isEnglish 
        ? "5 Days\nDeluxe Room\nBreakfast for Two\nTax Included" 
        : "٥ أيام\nغرفة ديلوكس\nشامل الافطار لشخصين\nشامل الضريبة",
      image: "/lovable-uploads/5974df04-1f8c-4a8f-84fe-1b2f10a35213.png",
      price: isEnglish ? "6035 SAR" : "6035 ريال"
    },
    {
      title: isEnglish ? "Continental Hotel Moscow" : "فندق كونتيننتال",
      stars: 5,
      description: isEnglish 
        ? "5 Days\nDeluxe Room\nBreakfast for Two\nTax Included" 
        : "٥ أيام\nغرفة ديلوكس\nشامل الافطار لشخصين\nشامل الضريبة",
      image: "/lovable-uploads/85a11f17-b95a-4f32-b58b-b164acb81e02.png",
      price: isEnglish ? "5818 SAR" : "5818 ريال"
    },
    {
      title: isEnglish ? "Marriott Royal Aurora Moscow" : "فندق ماريوت رويال أورورا موسكو",
      stars: 5,
      description: isEnglish 
        ? "Experience luxury in the heart of Moscow" 
        : "استمتع بالفخامة في قلب موسكو",
      image: "/lovable-uploads/b2fc7451-0f46-4450-a39e-9043f7477bec.png"
    },
    {
      title: isEnglish ? "Hyatt Regency Moscow Petrovsky Park" : "حياة ريجنسي موسكو بتروفسكي بارك",
      stars: 5,
      description: isEnglish 
        ? "Iconic luxury hotel with stunning views" 
        : "فندق فاخر مميز مع إطلالات خلابة",
      image: "/lovable-uploads/2de9565f-d413-4b19-bf20-26f25b32d5bf.png"
    },
    {
      title: isEnglish ? "Four Seasons Hotel Moscow" : "فندق فور سيزونز موسكو",
      stars: 5,
      description: isEnglish 
        ? "Modern luxury near Red Square" 
        : "فخامة عصرية بالقرب من الساحة الحمراء",
      image: "/lovable-uploads/e36ff51a-66d1-4db2-8a2b-eff17280f8e2.png"
    },
    {
      title: isEnglish ? "Lotte Hotel Moscow" : "فندق لوت موسكو",
      stars: 5,
      description: isEnglish 
        ? "Contemporary elegance in Moscow" 
        : "أناقة معاصرة في موسكو",
      image: "/lovable-uploads/ff8e45af-4216-40d3-a1de-839396bfb647.png"
    },
    {
      title: isEnglish ? "National Hotel Moscow" : "فندق ناشيونال موسكو",
      stars: 4,
      description: isEnglish 
        ? "Historic luxury in central Moscow" 
        : "فخامة تاريخية في وسط موسكو",
      image: "/lovable-uploads/4d789b22-424d-4316-b4ab-709390fb88a5.png"
    },
    {
      title: isEnglish ? "Crowne Plaza Moscow" : "كراون بلازا موسكو",
      stars: 4,
      description: isEnglish 
        ? "Business luxury in the city center" 
        : "فخامة الأعمال في وسط المدينة",
      image: "/lovable-uploads/a987e292-c472-4109-a5ea-4817d46d2f28.png"
    },
    {
      title: isEnglish ? "Novotel Moscow Centre" : "نوفوتيل موسكو سنتر",
      stars: 4,
      description: isEnglish 
        ? "Modern comfort in Moscow's heart" 
        : "راحة عصرية في قلب موسكو",
      image: "/lovable-uploads/9c33b5a1-e237-4ff0-b166-252db33a8650.png"
    },
    {
      title: isEnglish ? "Penta Hotel Moscow, Arbat" : "فندق بنتا موسكو، أربات",
      stars: 4,
      description: isEnglish 
        ? "Comfortable stay in Moscow" 
        : "إقامة مريحة في موسكو",
      image: "/lovable-uploads/57b6e0b9-c9ee-4ad5-ad8c-25f3f3b14369.png"
    },
    
    {
      title: isEnglish ? "Boutique Hotel Arbat" : "فندق بوتيك أربات",
      stars: 4,
      description: isEnglish 
        ? "7 Nights\nDeluxe Room\nBreakfast for Two\nTax Included" 
        : "٧ ليالي\nغرفة ديلوكس\nشامل الافطار لشخصين\nشامل الضريبة",
      image: "/lovable-uploads/ff32e8e2-8de8-4f3e-b046-ad3963178a07.png",
      price: isEnglish ? "3511 SAR" : "3511 ريال"
    },
    {
      title: isEnglish ? "Hotel Prosko Moscow" : "فندق بروسكو موسكو",
      stars: 4,
      description: isEnglish 
        ? "7 Nights\nDeluxe Room\nBreakfast for Two\nTax Included" 
        : "٧ ليالي\nغرفة ديلوكس\nشامل الافطار لشخصين\nشامل الضريبة",
      image: "/lovable-uploads/81ad15d7-4e66-4ac9-b781-caae5db61d42.png",
      price: isEnglish ? "3264 SAR" : "3264 ريال"
    },
    {
      title: isEnglish ? "Hotel Mercure Arbat Moskva" : "فندق ميركيور أربات موسكفا",
      stars: 4,
      description: isEnglish 
        ? "7 Nights\nDeluxe Room\nBreakfast for Two\nTax Included" 
        : "٧ ليالي\nغرفة ديلوكس\nشامل الافطار لشخصين\nشامل الضريبة",
      image: "/lovable-uploads/620ac010-f571-4edd-bbd8-3ecd1410bbc9.png",
      price: isEnglish ? "4737 SAR" : "4737 ريال"
    },
    {
      title: isEnglish ? "Intermark Residence Hotel & Resort" : "فندق ومنتجع إنترمارك ريزيدنس",
      stars: 5,
      description: isEnglish 
        ? "7 Nights\nDeluxe Room\nBreakfast for Two\nTax Included" 
        : "٧ ليالي\nغرفة ديلوكس\nشامل الافطار لشخصين\nشامل الضريبة",
      image: "/lovable-uploads/40cc63f2-8d26-4b1f-9ffd-a159789339f8.png",
      price: isEnglish ? "6359 SAR" : "6359 ريال"
    }
  ];

  const handleHotelSelect = (hotel: { title: string; price: string }) => {
    setSelectedHotel(hotel);
  };

  const pageVariants = {
    initial: { opacity: 0 },
    animate: { 
      opacity: 1,
      transition: { 
        duration: 0.5,
        staggerChildren: 0.2
      } 
    }
  };

  const sectionVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.7 } }
  };

  return (
    <motion.div 
      className="min-h-screen bg-gray-50"
      initial="initial"
      animate="animate"
      variants={pageVariants}
    >
      <Navbar />
      <MoscowHeader 
        title={isEnglish ? "Luxury Hotels in Moscow" : "فنادق فاخرة في موسكو"}
        description={isEnglish ? "Experience the magic of Moscow" : "عش سحر موسكو"}
      />
      <main className="container mx-auto px-4 py-12">
        <motion.div variants={sectionVariants}>
          <MoscowHotelsGrid hotels={hotels} onHotelSelect={handleHotelSelect} />
        </motion.div>
        
        <motion.div 
          className="max-w-3xl mx-auto mt-16"
          variants={sectionVariants}
        >
          <h2 className="text-3xl font-bold text-center mb-8 font-tajawal">
            {isEnglish ? "Book Your Stay" : "احجز إقامتك"}
          </h2>
          <MoscowHotelBookingForm selectedHotel={selectedHotel} />
        </motion.div>
      </main>
    </motion.div>
  );
};

export default MoscowOffers;
