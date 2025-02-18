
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
      tourDescription: "Experience the magic of Paris with our exclusive 7-day romantic getaway. Explore the city of love, visit iconic landmarks including the Eiffel Tower, enjoy romantic Seine River cruises, and indulge in exquisite French cuisine. Our carefully curated package includes luxury accommodations, guided tours, and unforgettable romantic experiences.",
      hotelName: "Warwick Paris",
      location: "Near Champs-Élysées",
      description: "Luxurious room with stunning city views, including daily breakfast buffet. Modern amenities and elegant decor create a perfect romantic atmosphere in the heart of Paris.",
      price: "3,580 SAR",
      nights: "6 Nights",
      days: "7 Days",
      book: "Book Now",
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
      },
      peninsulaHotel: {
        title: "The Peninsula Paris",
        description: "Luxurious 5-star palace hotel offering spectacular views of the city. Features a rooftop restaurant, spa, and indoor pool.",
        price: "4,200 SAR",
        nights: "6 Nights",
        days: "7 Days",
        room: "Superior Room",
        breakfast: "Breakfast Included",
        tax: "Tax Included",
        bookNow: "Book Now"
      },
      shangriLaHotel: {
        title: "Shangri-La Paris",
        description: "Historic palace hotel with Eiffel Tower views. Features Michelin-starred dining, wellness center, and elegant French-Asian decor.",
        price: "4,500 SAR",
        nights: "6 Nights",
        days: "7 Days",
        room: "Deluxe Room",
        breakfast: "Breakfast Included",
        tax: "Tax Included",
        bookNow: "Book Now"
      }
    },
    ar: {
      pageTitle: "رومانسية باريس",
      tourDescription: "استمتع بسحر باريس مع باقتنا الحصرية للعطلات الرومانسية لمدة 7 أيام. اكتشف مدينة الحب، وقم بزيارة المعالم الشهيرة بما فيها برج إيفل، واستمتع برحلات بحرية رومانسية في نهر السين، وتذوق أشهى المأكولات الفرنسية. تشمل باقتنا المختارة بعناية إقامة فاخرة وجولات مع مرشد سياحي وتجارب رومانسية لا تُنسى.",
      hotelName: "فندق وارويك باريس",
      location: "قريب من الشانزليزيه",
      description: "غرفة فاخرة مع إطلالات خلابة على المدينة، تشمل بوفيه إفطار يومي. مرافق عصرية وديكور أنيق يخلق أجواءً رومانسية مثالية في قلب باريس.",
      price: "3,580 ريال",
      nights: "٦ ليالي",
      days: "٧ أيام",
      book: "احجز الآن",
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
      },
      peninsulaHotel: {
        title: "ذا بنينسولا باريس",
        description: "فندق قصر فاخر من فئة 5 نجوم يوفر إطلالات رائعة على المدينة. يضم مطعماً على السطح وسبا وحمام سباحة داخلي.",
        price: "4,200 ريال",
        nights: "٦ ليالي",
        days: "٧ أيام",
        room: "غرفة سوبيريور",
        breakfast: "شامل الفطار",
        tax: "شامل الضريبة",
        bookNow: "احجز الآن"
      },
      shangriLaHotel: {
        title: "شانغريلا باريس",
        description: "فندق قصر تاريخي مع إطلالات على برج إيفل. يضم مطاعم حائزة على نجوم ميشلان ومركز عافية وديكور فرنسي آسيوي أنيق.",
        price: "4,500 ريال",
        nights: "٦ ليالي",
        days: "٧ أيام",
        room: "غرفة ديلوكس",
        breakfast: "شامل الفطار",
        tax: "شامل الضريبة",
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
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-12">
            <h1 className="text-4xl font-tajawal font-bold text-primary mb-6">
              {text.pageTitle}
            </h1>
            <p className="text-lg text-gray-700 font-tajawal leading-relaxed max-w-4xl mx-auto">
              {text.tourDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Hotel Card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-xl"
            >
              <div className="h-[200px] overflow-hidden">
                <img 
                  src="/lovable-uploads/58db8709-d912-49fe-8322-b98bf5e20d6a.png"
                  alt="Warwick Paris"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <h2 className="text-xl font-tajawal font-bold">
                    {text.hotelName}
                  </h2>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>

                <p className="text-gray-600 font-tajawal text-sm mb-4">
                  {text.description}
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm font-tajawal">{text.nights}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <BedDouble className="w-4 h-4" />
                    <span className="text-sm font-tajawal">{text.amenities.room}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Coffee className="w-4 h-4" />
                    <span className="text-sm font-tajawal">{text.amenities.breakfast}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-[#ea384c] font-tajawal text-xl font-bold">
                    {text.price}
                  </p>
                </div>

                <Button 
                  onClick={() => navigate('/contact')}
                  className="w-full py-2 text-sm font-tajawal"
                >
                  {text.book}
                </Button>
              </div>
            </motion.div>

            {/* Hotel Card 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl overflow-hidden shadow-xl"
            >
              <div className="h-[200px] overflow-hidden">
                <img 
                  src="/lovable-uploads/3974d6b9-c557-42cc-a7e1-ff83a6a93fcf.png"
                  alt="Hotel Armoni Paris"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <h2 className="text-xl font-tajawal font-bold">
                    {text.armoniHotel.title}
                  </h2>
                  <div className="flex items-center gap-1">
                    {[...Array(4)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>

                <p className="text-gray-600 font-tajawal text-sm mb-4">
                  {text.armoniHotel.description}
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm font-tajawal">{text.armoniHotel.nights}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <BedDouble className="w-4 h-4" />
                    <span className="text-sm font-tajawal">{text.armoniHotel.room}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Coffee className="w-4 h-4" />
                    <span className="text-sm font-tajawal">{text.armoniHotel.breakfast}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-[#ea384c] font-tajawal text-xl font-bold">
                    {text.armoniHotel.price}
                  </p>
                </div>

                <Button 
                  onClick={() => navigate('/contact')}
                  className="w-full py-2 text-sm font-tajawal"
                >
                  {text.armoniHotel.bookNow}
                </Button>
              </div>
            </motion.div>

            {/* Hotel Card 3 - Peninsula */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl overflow-hidden shadow-xl"
            >
              <div className="h-[200px] overflow-hidden">
                <img 
                  src="/lovable-uploads/aee5b3a3-0917-4cd7-a1fc-67c2e225c556.png"
                  alt="The Peninsula Paris"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <h2 className="text-xl font-tajawal font-bold">
                    {text.peninsulaHotel.title}
                  </h2>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>

                <p className="text-gray-600 font-tajawal text-sm mb-4">
                  {text.peninsulaHotel.description}
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm font-tajawal">{text.peninsulaHotel.nights}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <BedDouble className="w-4 h-4" />
                    <span className="text-sm font-tajawal">{text.peninsulaHotel.room}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Coffee className="w-4 h-4" />
                    <span className="text-sm font-tajawal">{text.peninsulaHotel.breakfast}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-[#ea384c] font-tajawal text-xl font-bold">
                    {text.peninsulaHotel.price}
                  </p>
                </div>

                <Button 
                  onClick={() => navigate('/contact')}
                  className="w-full py-2 text-sm font-tajawal"
                >
                  {text.peninsulaHotel.bookNow}
                </Button>
              </div>
            </motion.div>

            {/* Hotel Card 4 - Shangri-La */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl overflow-hidden shadow-xl"
            >
              <div className="h-[200px] overflow-hidden">
                <img 
                  src="/lovable-uploads/e67d772c-6261-43b4-aaf8-ba5caaea2a73.png"
                  alt="Shangri-La Paris"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <h2 className="text-xl font-tajawal font-bold">
                    {text.shangriLaHotel.title}
                  </h2>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>

                <p className="text-gray-600 font-tajawal text-sm mb-4">
                  {text.shangriLaHotel.description}
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm font-tajawal">{text.shangriLaHotel.nights}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <BedDouble className="w-4 h-4" />
                    <span className="text-sm font-tajawal">{text.shangriLaHotel.room}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Coffee className="w-4 h-4" />
                    <span className="text-sm font-tajawal">{text.shangriLaHotel.breakfast}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-[#ea384c] font-tajawal text-xl font-bold">
                    {text.shangriLaHotel.price}
                  </p>
                </div>

                <Button 
                  onClick={() => navigate('/contact')}
                  className="w-full py-2 text-sm font-tajawal"
                >
                  {text.shangriLaHotel.bookNow}
                </Button>
              </div>
            </motion.div>

          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default ParisOffer;

