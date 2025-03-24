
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
    image: "/lovable-uploads/152b3018-6bc8-439c-a3a4-f209a349639d.png",
    price: isEnglish ? "From $300/night" : "من ٣٠٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["City View", "Spa", "Fine Dining", "Modern Building"]
      : ["إطلالة على المدينة", "سبا", "مطعم فاخر", "مبنى عصري"],
  },
  {
    id: "istanbul-2",
    title: isEnglish ? "Grand Aras Hotel & Suites" : "جراند أراس للفنادق والأجنحة",
    description: isEnglish 
      ? "Ottoman imperial palace converted into a luxury hotel"
      : "قصر عثماني إمبراطوري تم تحويله إلى فندق فاخر",
    image: "/lovable-uploads/46c409f2-0cec-4392-8350-9ff719792b78.png",
    price: isEnglish ? "From $350/night" : "من ٣٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Historic Palace", "Infinity Pool", "Ottoman Cuisine", "Luxury Spa"]
      : ["قصر تاريخي", "مسبح لا نهائي", "مطبخ عثماني", "سبا فاخر"],
  },
  {
    id: "istanbul-3",
    title: isEnglish ? "Holmark Hotel & Spa Istanbul" : "فندق وسبا هولمارك إسطنبول",
    description: isEnglish 
      ? "Modern luxury in the heart of Istanbul"
      : "فخامة عصرية في قلب اسطنبول",
    image: "/lovable-uploads/5f204faa-a87d-4073-9ac1-52d6fa84ee02.png",
    price: isEnglish ? "From $280/night" : "من ٢٨٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Shopping Mall Access", "Spa", "Panoramic Views", "Butler Service"]
      : ["وصول إلى مركز تسوق", "سبا", "إطلالات بانورامية", "خدمة كبير الخدم"],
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
