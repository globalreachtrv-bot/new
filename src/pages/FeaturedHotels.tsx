import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { PageBanner } from "@/components/cairo/PageBanner";
import { FeaturedHotelSection } from "@/components/cairo/FeaturedHotelSection";
import { BookingFormSection } from "@/components/cairo/BookingFormSection";
import { FooterSection } from "@/components/home/FooterSection";
import { FeaturedHotel } from "@/types/featuredHotel";

// Hotel data
const getIstanbulHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "istanbul-1",
    title: isEnglish ? "TRYP By Wyndham Istanbul Sisli" : "تريب باي ويندام إسطنبول شيشلي",
    description: isEnglish 
      ? "Modern hotel in the vibrant Sisli district"
      : "فندق عصري في حي شيشلي النابض بالحياة",
    image: "/lovable-uploads/bb7290a5-caa1-4431-9f7f-f5ce07434801.png",
    price: isEnglish ? "From $300/night" : "من ٣٠٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["City View", "Spa", "Fine Dining", "Modern Building"]
      : ["إطلالة على المدينة", "سبا", "مطعم فاخر", "مبنى عصري"],
  },
  {
    id: "istanbul-2",
    title: isEnglish ? "Grand Aras Hotel & Suites" : "جراند أراس للفنادق والأجنحة - شيشلي",
    description: isEnglish 
      ? "Ottoman imperial palace converted into a luxury hotel"
      : "قصر عثماني إمبراطوري تم تحويله إلى فندق فاخر",
    image: "/lovable-uploads/bb7f6ff6-9745-4086-9a5b-d444c318c7e1.png",
    price: isEnglish ? "From $350/night" : "من ٣٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Historic Palace", "Infinity Pool", "Ottoman Cuisine", "Luxury Spa"]
      : ["قصر تاريخي", "مسبح لا نهائي", "مطبخ عثماني", "سبا فاخر"],
  },
  {
    id: "istanbul-3",
    title: isEnglish ? "Holmark Hotel & Spa Istanbul" : "فندق وسبا هولمارك إسطنبول - شيشلي",
    description: isEnglish 
      ? "Modern luxury in the heart of Istanbul"
      : "فخامة عصرية في قلب اسطنبول",
    image: "/lovable-uploads/d9505715-41cb-4731-a7a3-252a08619acd.png",
    price: isEnglish ? "From $280/night" : "من ٢٨٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Shopping Mall Access", "Spa", "Panoramic Views", "Butler Service"]
      : ["وصول إلى مركز تسوق", "سبا", "إطلالات بانورامية", "خدمة كبير الخدم"],
  },
  // New Hotel 1
  {
    id: "istanbul-4",
    title: isEnglish ? "Four Seasons Istanbul at Sultanahmet" : "فور سيزونز إسطنبول في السلطان أحمد",
    description: isEnglish 
      ? "Elegant luxury hotel in a historic building near major attractions"
      : "فندق فاخر أنيق في مبنى تاريخي بالقرب من المعالم الرئيسية",
    image: "/lovable-uploads/81ad15d7-4e66-4ac9-b781-caae5db61d42.png",
    price: isEnglish ? "From $450/night" : "من ٤٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Historic District", "Rooftop Terrace", "Turkish Bath", "Hagia Sophia View"]
      : ["حي تاريخي", "شرفة السطح", "حمام تركي", "إطلالة على آيا صوفيا"],
  },
  // New Hotel 2
  {
    id: "istanbul-5",
    title: isEnglish ? "Pera Palace Hotel" : "فندق قصر بيرا",
    description: isEnglish 
      ? "Historic hotel with Belle Époque elegance and timeless luxury"
      : "فندق تاريخي بأناقة البيل إيبوك وفخامة خالدة",
    image: "/lovable-uploads/a3e45b11-b443-4a4c-a19b-a9d2dfe5448b.png",
    price: isEnglish ? "From $320/night" : "من ٣٢٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Heritage Building", "Agatha Christie Suite", "Orient Express History", "Afternoon Tea"]
      : ["مبنى تراثي", "جناح أجاثا كريستي", "تاريخ أورينت إكسبريس", "شاي بعد الظهر"],
  },
  // New Hotel 3
  {
    id: "istanbul-6",
    title: isEnglish ? "Ciragan Palace Kempinski" : "قصر سيراجان كمبينسكي",
    description: isEnglish 
      ? "Ottoman imperial palace on the shores of the Bosphorus"
      : "قصر عثماني إمبراطوري على ضفاف البوسفور",
    image: "/lovable-uploads/a983bfde-fee8-417e-9133-e9397d7f2e1a.png",
    price: isEnglish ? "From $550/night" : "من ٥٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Waterfront Palace", "Historic Suites", "Ottoman Spa", "Fine Dining"]
      : ["قصر على الواجهة البحرية", "أجنحة تاريخية", "سبا عثماني", "مطاعم فاخرة"],
  },
  // New Hotel 4
  {
    id: "istanbul-7",
    title: isEnglish ? "Delta Hotels Istanbul Levent" : "دلتا هوتيلز إسطنبول ليفنت",
    description: isEnglish 
      ? "Luxury hotel offering panoramic views of the Bosphorus"
      : "فندق فاخر يوفر إطلالات بانورامية على البوسفور",
    image: "/lovable-uploads/b76534f9-d157-4c57-a036-d419f590d711.png",
    price: isEnglish ? "From $420/night" : "من ٤٢٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Bosphorus View", "Rooftop Pool", "Spa with Turkish Bath", "Club Lounge"]
      : ["إطلالة على البوسفور", "مسبح على السطح", "سبا مع حمام تركي", "صالة النادي"],
  },
  // New Hotel 5
  {
    id: "istanbul-8",
    title: isEnglish ? "Shangri-La Bosphorus" : "شانغريلا البوسفور",
    description: isEnglish 
      ? "Waterfront luxury with Asian-inspired elegance"
      : "فخامة على الواجهة البحرية بأناقة مستوحاة من آسيا",
    image: "/lovable-uploads/af6d62f8-5f14-4737-a244-ff22f63db702.png",
    price: isEnglish ? "From $400/night" : "من ٤٠٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Waterfront Location", "Chinese Restaurant", "CHI Spa", "Marble Bathrooms"]
      : ["موقع على الواجهة البحرية", "مطعم صيني", "سبا تشي", "حمامات رخامية"],
  },
  // New Hotel 6
  {
    id: "istanbul-9",
    title: isEnglish ? "Sumahan on the Water" : "سوماهان على الماء",
    description: isEnglish 
      ? "Boutique hotel in a restored Ottoman distillery on the Asian shore"
      : "فندق بوتيك في مقطرة عثمانية مرممة على الشاطئ الآسيوي",
    image: "/lovable-uploads/93ccb194-adbd-4192-b9b8-21145160620a.png",
    price: isEnglish ? "From $290/night" : "من ٢٩٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Waterfront Rooms", "Private Boat Service", "Turkish Breakfast", "Family Owned"]
      : ["غرف على الواجهة البحرية", "خدمة قارب خاصة", "إفطار تركي", "مملوك للعائلة"],
  },
];

const getDubaiHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "dubai-1",
    title: isEnglish ? "Radisson Blu Hotel Istanbul, Sisli" : "فندق راديسون بلو إسطنبول، شيشلي",
    description: isEnglish 
      ? "Iconic 7-star luxury hotel on its own island"
      : "فندق أيقوني بـ 7 نجوم على جزيرته الخاصة",
    image: "/lovable-uploads/97d8acbf-c1f5-4398-88d9-67ad54ea3dae.png",
    price: isEnglish ? "From $1000/night" : "من ١٠٠٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Private Beach", "Butler Service", "Underwater Restaurant", "Gold Interiors"]
      : ["شاطئ خاص", "خدمة كبير الخدم", "مطعم تحت الماء", "ديكورات ذهبية"],
  },
  {
    id: "dubai-2",
    title: isEnglish ? "CVK Park Bosphorus Hotel Istanbul" : "فندق سي في كيه بارك البوسفور إسطنبول",
    description: isEnglish 
      ? "Luxury resort on the iconic Palm Jumeirah"
      : "منتجع فاخر على نخلة جميرا الشهيرة",
    image: "/lovable-uploads/0e33c37e-10fd-4fba-81d2-79066fa72d08.png",
    price: isEnglish ? "From $400/night" : "من ٤٠٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Aquaventure Waterpark", "Lost Chambers Aquarium", "Celebrity Chef Restaurants", "Palm Location"]
      : ["حديقة أكوافنتشر المائية", "متحف الحجرات المفقودة للأحياء المائية", "مطاعم من طهاة مشاهير", "موقع النخلة"],
  },
  {
    id: "dubai-3",
    title: isEnglish ? "Novotel Istanbul Bosphorus Hotel" : "فندق نوفوتيل إسطنبول البوسفور",
    description: isEnglish 
      ? "Luxury hotel with stunning views of Burj Khalifa"
      : "فندق فاخر مع إطلالات خلابة على برج خليفة",
    image: "/lovable-uploads/ec026ce6b-696c-42bc-af74-0bc8a17c871d.png",
    price: isEnglish ? "From $350/night" : "من ٣٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Burj Khalifa View", "Dubai Mall Access", "Infinity Pool", "Spa"]
      : ["إطلالة على برج خليفة", "وصول إلى دبي مول", "مسبح لا نهائي", "سبا"],
  },
];

const FeaturedHotels = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedHotel, setSelectedHotel] = useState<{ title: string; price: string } | null>(null);

  const handleBookNow = (hotel: { title: string; price: string }) => {
    setSelectedHotel(hotel);
    
    // Scroll to booking form
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
      bookingForm.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const title = isEnglish ? "Featured Hotels" : "فنادق مميزة";
  const subtitle = isEnglish 
    ? "Discover our selection of premium hotels in Istanbul and Dubai"
    : "اكتشف مجموعتنا من الفنادق الفاخرة في اسطنبول ودبي";

  // Get hotel data
  const istanbulHotels = getIstanbulHotels(isEnglish);
  const dubaiHotels = getDubaiHotels(isEnglish);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <PageBanner 
        title={title}
        subtitle={subtitle}
        imageUrl="/lovable-uploads/d4b55e14-75ea-4967-aa62-40d520deb5ae.png"
      />

      <main className="container mx-auto px-4 py-16">
        {/* Istanbul Hotels Section */}
        <FeaturedHotelSection 
          title={isEnglish ? "Istanbul Hotels" : "فنادق اسطنبول"}
          hotels={istanbulHotels}
          filteredHotels={istanbulHotels}
          isFiltering={false}
          bookNowText={isEnglish ? "Book Now" : "احجز الآن"}
          onBookNow={handleBookNow}
          startIndex={0}
        />

        {/* Dubai Hotels Section */}
        <FeaturedHotelSection 
          title={isEnglish ? "Dubai Hotels" : "فنادق دبي"}
          hotels={dubaiHotels}
          filteredHotels={dubaiHotels}
          isFiltering={false}
          bookNowText={isEnglish ? "Book Now" : "احجز الآن"}
          onBookNow={handleBookNow}
          startIndex={istanbulHotels.length}
        />

        <BookingFormSection 
          selectedHotel={selectedHotel}
          title={isEnglish ? "Book Your 5 Days Stay" : "احجز إقامتك ٥ أيام"}
        />
      </main>
      
      <FooterSection />
    </div>
  );
};

export default FeaturedHotels;
