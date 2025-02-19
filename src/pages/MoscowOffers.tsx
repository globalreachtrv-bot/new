
import { Navbar } from "@/components/Navbar";
import { MoscowHeader } from "@/components/moscow/MoscowHeader";
import { MoscowHotelsGrid } from "@/components/moscow/MoscowHotelsGrid";
import { MoscowHotelBookingForm } from "@/components/moscow/MoscowHotelBookingForm";
import { useContext } from "react";
import { LanguageContext } from "../App";

const MoscowOffers = () => {
  const { isEnglish } = useContext(LanguageContext);

  const hotels = [
    {
      title: isEnglish ? "Marriott Royal Aurora Moscow" : "فندق ماريوت رويال أورورا موسكو",
      stars: 5,
      description: isEnglish 
        ? "Experience luxury in the heart of Moscow" 
        : "استمتع بالفخامة في قلب موسكو",
      image: "/lovable-uploads/e4ad6768-ca93-4b09-a6e6-7950a0f773b3.png"
    },
    {
      title: isEnglish ? "Ritz-Carlton Moscow" : "ريتز كارلتون موسكو",
      stars: 5,
      description: isEnglish 
        ? "Iconic luxury hotel with stunning views" 
        : "فندق فاخر مميز مع إطلالات خلابة",
      image: "/lovable-uploads/e355b54a-5a2b-4afc-ba44-ca075210361f.png"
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
      image: "/lovable-uploads/e2019119-7b45-4c69-9243-c436f13e1acf.png"
    },
    {
      title: isEnglish ? "National Hotel Moscow" : "فندق ناشيونال موسكو",
      stars: 5,
      description: isEnglish 
        ? "Historic luxury in central Moscow" 
        : "فخامة تاريخية في وسط موسكو",
      image: "/lovable-uploads/aee5b3a3-0917-4cd7-a1fc-67c2e225c556.png"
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
      image: "/lovable-uploads/a983bfde-fee8-417e-9133-e9397d7f2e1a.png"
    },
    {
      title: isEnglish ? "Holiday Inn Moscow" : "هوليداي إن موسكو",
      stars: 4,
      description: isEnglish 
        ? "Comfortable stay in Moscow" 
        : "إقامة مريحة في موسكو",
      image: "/lovable-uploads/a7b40a38-3398-4bd7-9db8-9bfd26f3ddfa.png"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <MoscowHeader 
        title={isEnglish ? "Luxury Hotels in Moscow" : "فنادق فاخرة في موسكو"}
        description={isEnglish ? "Experience the magic of Moscow" : "عش سحر موسكو"}
      />
      <main className="container mx-auto px-4 py-12">
        <MoscowHotelsGrid hotels={hotels} />
        <div className="max-w-3xl mx-auto mt-16">
          <h2 className="text-3xl font-bold text-center mb-8 font-tajawal">
            {isEnglish ? "Book Your 7 Nights Stay" : "احجز إقامتك ٧ ليالي"}
          </h2>
          <MoscowHotelBookingForm />
        </div>
      </main>
    </div>
  );
};

export default MoscowOffers;
