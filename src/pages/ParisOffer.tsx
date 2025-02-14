
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Star, Calendar, MapPin, BedDouble, Coffee, Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { LanguageContext } from "../App";

const ParisOffer = () => {
  const navigate = useNavigate();
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      pageTitle: "Romance in Paris",
      hotelName: "Warwick Paris",
      location: "Near Champs-Élysées",
      description: "Luxurious room with stunning city views, including daily breakfast buffet. Modern amenities and elegant decor create a perfect romantic atmosphere in the heart of Paris.",
      price: "3,580 SAR",
      nights: "6 Nights",
      days: "7 Days",
      book: "Book Now",
      back: "Back to Offers",
      amenities: {
        room: "Double Room",
        breakfast: "Breakfast Included",
        tax: "Tax Included"
      },
      armoniHotel: {
        title: "Hotel Armoni Paris",
        description: "Experience the charm of Paris at Hotel Armoni. Located in the vibrant 17th arrondissement, this boutique hotel offers modern comfort with Parisian elegance.",
        price: "3,000 SAR",
        nights: "6 Nights",
        days: "7 Days",
        room: "Double Room",
        breakfast: "Breakfast Included",
        tax: "Tax Included",
        deluxeRoom: "Deluxe Room with Breakfast",
        bookNow: "Book Now"
      }
    },
    ar: {
      pageTitle: "رومانسية باريس",
      hotelName: "فندق وارويك باريس",
      location: "قريب من الشانزليزيه",
      description: "غرفة فاخرة مع إطلالات خلابة على المدينة، تشمل بوفيه إفطار يومي. مرافق عصرية وديكور أنيق يخلق أجواءً رومانسية مثالية في قلب باريس.",
      price: "3,580 ريال",
      nights: "٦ ليالي",
      days: "٧ أيام",
      book: "احجز الآن",
      back: "عودة إلى العروض",
      amenities: {
        room: "غرفة دبل لشخصين",
        breakfast: "شامل الفطار",
        tax: "شامل الضريبة"
      },
      armoniHotel: {
        title: "فندق أرموني باريس",
        description: "اختبر سحر باريس في فندق أرموني. يقع في الدائرة السابعة عشر النابضة بالحياة، يقدم هذا الفندق البوتيكي الراحة العصرية مع الأناقة الباريسية.",
        price: "3,000 ريال",
        nights: "٦ ليالي",
        days: "٧ أيام",
        room: "غرفة دبل لشخصين",
        breakfast: "شامل الفطار",
        tax: "شامل الضريبة",
        deluxeRoom: "غرفة ديلوكس مع إفطار",
        bookNow: "احجز الآن"
      }
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6"
        >
          <div className="text-center md:col-span-2 mb-8">
            <h1 className="text-4xl font-tajawal font-bold text-primary">
              {text.pageTitle}
            </h1>
          </div>

          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            className="mb-6 md:col-span-2"
          >
            {text.back}
          </Button>

          {/* Card 1 */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-xl flex flex-col h-full">
            <div className="h-[400px] overflow-hidden">
              <img 
                src="/lovable-uploads/58db8709-d912-49fe-8322-b98bf5e20d6a.png"
                alt="Warwick Paris"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-8 flex flex-col flex-grow">
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <h1 className="text-3xl font-tajawal font-bold">
                  {text.hotelName}
                </h1>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-6 mb-8">
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-5 h-5" />
                  <span className="font-tajawal">{text.location}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-5 h-5" />
                  <span className="font-tajawal">{text.nights} / {text.days}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <BedDouble className="w-5 h-5" />
                  <span className="font-tajawal">
                    {isEnglish ? "Deluxe Room with Breakfast" : "غرفة ديلوكس مع إفطار"}
                  </span>
                </div>
              </div>

              <p className="text-gray-600 font-tajawal text-lg leading-relaxed mb-8">
                {text.description}
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-2 text-gray-600">
                  <BedDouble className="w-5 h-5" />
                  <span className="font-tajawal">{text.amenities.room}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Coffee className="w-5 h-5" />
                  <span className="font-tajawal">{text.amenities.breakfast}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Receipt className="w-5 h-5" />
                  <span className="font-tajawal">{text.amenities.tax}</span>
                </div>
              </div>

              <div className="mt-auto">
                <div className="mb-8">
                  <p className="text-[#ea384c] font-tajawal text-3xl font-bold">
                    {text.price}
                  </p>
                </div>

                <Button 
                  onClick={() => navigate('/contact')}
                  className="w-full py-6 text-lg font-tajawal"
                >
                  {text.book}
                </Button>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-xl flex flex-col h-full">
            <div className="h-[400px] overflow-hidden">
              <img 
                src="/lovable-uploads/3974d6b9-c557-42cc-a7e1-ff83a6a93fcf.png"
                alt="Hotel Armoni Paris"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-8 flex flex-col flex-grow">
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <h2 className="text-2xl font-tajawal font-bold">
                  {text.armoniHotel.title}
                </h2>
                <div className="flex items-center gap-1">
                  {[...Array(4)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-6 mb-8">
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-5 h-5" />
                  <span className="font-tajawal">
                    {text.armoniHotel.nights} / {text.armoniHotel.days}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <BedDouble className="w-5 h-5" />
                  <span className="font-tajawal">
                    {text.armoniHotel.deluxeRoom}
                  </span>
                </div>
              </div>

              <p className="text-gray-600 font-tajawal text-lg leading-relaxed mb-8">
                {text.armoniHotel.description}
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-2 text-gray-600">
                  <BedDouble className="w-5 h-5" />
                  <span className="font-tajawal">{text.armoniHotel.room}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Coffee className="w-5 h-5" />
                  <span className="font-tajawal">{text.armoniHotel.breakfast}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Receipt className="w-5 h-5" />
                  <span className="font-tajawal">{text.armoniHotel.tax}</span>
                </div>
              </div>

              <div className="mt-auto">
                <div className="mb-8">
                  <p className="text-[#ea384c] font-tajawal text-2xl font-bold">
                    {text.armoniHotel.price}
                  </p>
                </div>

                <Button 
                  onClick={() => navigate('/contact')}
                  className="w-full py-6 text-lg font-tajawal"
                >
                  {text.armoniHotel.bookNow}
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default ParisOffer;
