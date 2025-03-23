
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { PageBanner } from "@/components/cairo/PageBanner";
import { FeaturedHotelSection } from "@/components/cairo/FeaturedHotelSection";
import { BookingFormSection } from "@/components/cairo/BookingFormSection";
import { FooterSection } from "@/components/home/FooterSection";
import { FeaturedHotel } from "@/types/featuredHotel";

// Hotel data
const getMeccaHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "mecca-1",
    title: isEnglish ? "Makkah Millennium Hotel" : "فندق ميلينيوم مكة",
    description: isEnglish 
      ? "5-star luxury hotel near the Holy Haram"
      : "فندق فاخر 5 نجوم بالقرب من الحرم الشريف",
    image: "/lovable-uploads/87e0b31b-49b9-46b5-9ec2-febf3be81a98.png",
    price: isEnglish ? "From $180/night" : "من ١٨٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Close to Haram", "Free Breakfast", "WiFi", "Concierge Service"]
      : ["قريب من الحرم", "إفطار مجاني", "واي فاي", "خدمة الاستقبال"],
  },
  {
    id: "mecca-2",
    title: isEnglish ? "Conrad Makkah" : "كونراد مكة",
    description: isEnglish 
      ? "Luxurious accommodation with Kaaba views"
      : "إقامة فاخرة مع إطلالات على الكعبة",
    image: "/lovable-uploads/6f36f050-2dbc-4852-bbcb-49880bd8556e.png",
    price: isEnglish ? "From $210/night" : "من ٢١٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Kaaba View", "Spa", "5 Restaurants", "Luxury Suites"]
      : ["إطلالة على الكعبة", "سبا", "٥ مطاعم", "أجنحة فاخرة"],
  },
  {
    id: "mecca-3",
    title: isEnglish ? "Makkah Clock Royal Tower" : "برج الساعة الملكي مكة",
    description: isEnglish 
      ? "Iconic hotel with stunning views of the Holy Kaaba"
      : "فندق مميز بإطلالات خلابة على الكعبة المشرفة",
    image: "/lovable-uploads/336a624f-e9aa-464a-81ac-6aedd1bc8b95.png",
    price: isEnglish ? "From $250/night" : "من ٢٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Iconic Location", "Shopping Mall", "Buffet", "Luxury Spa"]
      : ["موقع مميز", "مركز تسوق", "بوفيه", "سبا فاخر"],
  },
];

const getMedinaHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "medina-1",
    title: isEnglish ? "Dar Al Taqwa Hotel" : "فندق دار التقوى",
    description: isEnglish 
      ? "Luxurious hotel with view of the Prophet's Mosque"
      : "فندق فاخر مع إطلالة على المسجد النبوي",
    image: "/lovable-uploads/81a54cd0-79fb-48e7-8a8c-1195a4bae151.png",
    price: isEnglish ? "From $170/night" : "من ١٧٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["View of Haram", "Free Breakfast", "Prayer Area", "Room Service"]
      : ["إطلالة على الحرم", "إفطار مجاني", "منطقة صلاة", "خدمة الغرف"],
  },
  {
    id: "medina-2",
    title: isEnglish ? "Madinah Hilton Hotel" : "فندق هيلتون المدينة",
    description: isEnglish 
      ? "Classic elegance near the Prophet's Mosque"
      : "أناقة كلاسيكية بالقرب من المسجد النبوي",
    image: "/lovable-uploads/c32f7916-1d6e-4ce7-bc0c-8970a76a0f2d.png",
    price: isEnglish ? "From $150/night" : "من ١٥٠$ / ليلة",
    rating: 4,
    features: isEnglish 
      ? ["5 min to Haram", "Business Center", "Fitness Center", "Dining Options"]
      : ["٥ دقائق للحرم", "مركز أعمال", "مركز لياقة", "خيارات طعام"],
  },
];

const getIstanbulHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "istanbul-1",
    title: isEnglish ? "Four Seasons Bosphorus" : "فور سيزونز البوسفور",
    description: isEnglish 
      ? "Luxury hotel on the shores of the Bosphorus"
      : "فندق فاخر على ضفاف البوسفور",
    image: "/lovable-uploads/152b3018-6bc8-439c-a3a4-f209a349639d.png",
    price: isEnglish ? "From $300/night" : "من ٣٠٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Bosphorus View", "Spa", "Fine Dining", "Historic Building"]
      : ["إطلالة على البوسفور", "سبا", "مطعم فاخر", "مبنى تاريخي"],
  },
  {
    id: "istanbul-2",
    title: isEnglish ? "Çırağan Palace Kempinski" : "قصر شيراغان كمبينسكي",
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
    title: isEnglish ? "Raffles Istanbul" : "رافلز اسطنبول",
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
    title: isEnglish ? "Burj Al Arab" : "برج العرب",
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
    title: isEnglish ? "Atlantis The Palm" : "أتلانتس النخلة",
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
    title: isEnglish ? "Address Downtown" : "العنوان وسط المدينة",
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
    ? "Discover our selection of premium hotels in Mecca, Medina, Istanbul and Dubai"
    : "اكتشف مجموعتنا من الفنادق الفاخرة في مكة المكرمة والمدينة المنورة واسطنبول ودبي";

  // Get hotel data
  const meccaHotels = getMeccaHotels(isEnglish);
  const medinaHotels = getMedinaHotels(isEnglish);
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
        {/* Mecca Hotels Section */}
        <FeaturedHotelSection 
          title={isEnglish ? "Mecca Hotels" : "فنادق مكة المكرمة"}
          hotels={meccaHotels}
          filteredHotels={meccaHotels}
          isFiltering={false}
          bookNowText={isEnglish ? "Book Now" : "احجز الآن"}
          onBookNow={handleBookNow}
          startIndex={0}
        />
        
        {/* Medina Hotels Section */}
        <FeaturedHotelSection 
          title={isEnglish ? "Medina Hotels" : "فنادق المدينة المنورة"}
          hotels={medinaHotels}
          filteredHotels={medinaHotels}
          isFiltering={false}
          bookNowText={isEnglish ? "Book Now" : "احجز الآن"}
          onBookNow={handleBookNow}
          startIndex={meccaHotels.length}
        />

        {/* Istanbul Hotels Section */}
        <FeaturedHotelSection 
          title={isEnglish ? "Istanbul Hotels" : "فنادق اسطنبول"}
          hotels={istanbulHotels}
          filteredHotels={istanbulHotels}
          isFiltering={false}
          bookNowText={isEnglish ? "Book Now" : "احجز الآن"}
          onBookNow={handleBookNow}
          startIndex={meccaHotels.length + medinaHotels.length}
        />

        {/* Dubai Hotels Section */}
        <FeaturedHotelSection 
          title={isEnglish ? "Dubai Hotels" : "فنادق دبي"}
          hotels={dubaiHotels}
          filteredHotels={dubaiHotels}
          isFiltering={false}
          bookNowText={isEnglish ? "Book Now" : "احجز الآن"}
          onBookNow={handleBookNow}
          startIndex={meccaHotels.length + medinaHotels.length + istanbulHotels.length}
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
