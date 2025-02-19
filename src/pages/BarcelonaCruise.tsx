import { useContext } from "react";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { LanguageContext } from "../App";
import { Button } from "@/components/ui/button";
import { CalendarDays, Users, Ship, Timer, Utensils, Waves, ChevronDown } from "lucide-react";

const BarcelonaCruise = () => {
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      title: "Mediterranean Sea Cruise - Princess Cruises",
      subtitle: "7 Nights Barcelona Cruise Package",
      description: "Experience the beauty of the Mediterranean Sea with Princess Cruises, departing from Barcelona. This 7-night cruise offers luxurious accommodations, fine dining, and unforgettable entertainment.",
      features: [
        { icon: CalendarDays, text: "7 Nights" },
        { icon: Users, text: "2 Persons" },
        { icon: Ship, text: "Princess Cruises" },
        { icon: Timer, text: "Full Board" },
        { icon: Utensils, text: "All Meals Included" },
        { icon: Waves, text: "Mediterranean Route" }
      ],
      prices: [
        { type: "Inside Cabin", price: "Starting from SAR 9,888 for two" },
        { type: "Outside Cabin", price: "Starting from SAR 10,333 for two" },
        { type: "Balcony Cabin", price: "Starting from SAR 13,777 for two" }
      ],
      includes: [
        "7 nights accommodation on board",
        "All meals in main dining venues",
        "Entertainment programs",
        "Access to ship facilities",
        "Port charges and taxes"
      ],
      excludes: [
        "Flights to Barcelona",
        "Travel insurance",
        "Shore excursions",
        "Spa treatments",
        "Specialty dining venues"
      ],
      buttonText: "Book Now",
      itinerary: [
        { day: "Day 1", location: "Barcelona, Spain" },
        { day: "Day 2", location: "At Sea" },
        { day: "Day 3", location: "Gibraltar" },
        { day: "Day 4", location: "At Sea" },
        { day: "Day 5", location: "Marseille (Provence), France" },
        { day: "Day 6", location: "Genoa, Italy" },
        { day: "Day 7", location: "La Spezia (Florence/Pisa), Italy" },
        { day: "Day 8", location: "Civitavecchia (Rome), Italy" }
      ]
    },
    ar: {
      title: "كروز البحر المتوسط - برنسيس كروزس",
      subtitle: "7 ليالي كروز برشلونة",
      description: "استمتع بجمال البحر الأبيض المتوسط مع برنسيس كروزس، انطلاقاً من برشلونة. يقدم هذا الكروز لمدة 7 ليالي إقامة فاخرة وتجربة طعام راقية وترفيه لا يُنسى.",
      features: [
        { icon: CalendarDays, text: "7 ليالي" },
        { icon: Users, text: "شخصين" },
        { icon: Ship, text: "برنسيس كروزس" },
        { icon: Timer, text: "إقامة كاملة" },
        { icon: Utensils, text: "جميع الوجبات مشمولة" },
        { icon: Waves, text: "مسار البحر المتوسط" }
      ],
      prices: [
        { type: "كابينة داخلية", price: "تبدأ من 9,888 ريال للشخصين" },
        { type: "كابينة خارجية", price: "تبدأ من 10,333 ريال للشخصين" },
        { type: "كابينة مع شرفة", price: "تبدأ من 13,777 ريال للشخصين" }
      ],
      includes: [
        "إقامة 7 ليالي على متن السفينة",
        "جميع الوجبات في المطاعم الرئيسية",
        "برامج الترفيه",
        "استخدام مرافق السفينة",
        "رسوم الموانئ والضرائب"
      ],
      excludes: [
        "تذاكر الطيران إلى برشلونة",
        "التأمين على السفر",
        "الرحلات البرية",
        "علاجات السبا",
        "المطاعم المتخصصة"
      ],
      buttonText: "احجز الآن",
      itinerary: [
        { day: "اليوم الأول", location: "برشلونة، إسبانيا" },
        { day: "اليوم الثاني", location: "يوم في البحر" },
        { day: "اليوم الثالث", location: "جبل طارق" },
        { day: "اليوم الرابع", location: "يوم في البحر" },
        { day: "اليوم الخامس", location: "مرسيليا (بروفانس)، فرنسا" },
        { day: "اليوم السادس", location: "جنوة، إيطاليا" },
        { day: "اليوم السابع", location: "لا سبيتسيا (لزيارة فلورنسا/بيزا)، إيطاليا" },
        { day: "اليوم الثامن", location: "تشيفيتافيكيا (لزيارة روما)، إيطاليا" }
      ]
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  return (
    <div 
      className="min-h-screen bg-[#1EAEDB] bg-opacity-90"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1500375592092-40eb2168fd21')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay',
      }}
    >
      <div className="bg-black/10 min-h-screen">
        <Navbar />
        
        <main className="container mx-auto px-4 pt-24 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-tajawal font-bold text-white mb-4">
              {text.title}
            </h1>
            <p className="text-xl text-white/90 font-tajawal">
              {text.subtitle}
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto">
            {/* Main Image */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-xl overflow-hidden mb-8 shadow-xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21"
                alt="Barcelona Cruise"
                className="w-full h-[400px] object-cover"
              />
            </motion.div>

            {/* Description */}
            <div className="bg-white/95 rounded-xl p-8 mb-8 shadow-xl">
              <p className="text-gray-700 font-tajawal text-lg leading-relaxed">
                {text.description}
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
              {text.features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/95 p-4 rounded-xl shadow-lg text-center"
                >
                  <feature.icon className="w-8 h-8 mx-auto mb-2 text-accent" />
                  <p className="font-tajawal text-gray-700">{feature.text}</p>
                </motion.div>
              ))}
            </div>

            {/* Prices */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {text.prices.map((price, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/95 p-6 rounded-xl shadow-lg"
                >
                  <h3 className="text-xl font-tajawal font-bold text-primary mb-2">
                    {price.type}
                  </h3>
                  <p className="text-accent font-tajawal font-bold">
                    {price.price}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Includes & Excludes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Includes */}
              <div className="bg-white/95 p-6 rounded-xl shadow-lg">
                <h3 className="text-2xl font-tajawal font-bold text-primary mb-4">
                  {isEnglish ? "What's Included" : "يشمل العرض"}
                </h3>
                <ul className="space-y-2">
                  {text.includes.map((item, index) => (
                    <li key={index} className="flex items-center text-gray-700 font-tajawal">
                      <span className="mr-2 text-accent">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Excludes */}
              <div className="bg-white/95 p-6 rounded-xl shadow-lg">
                <h3 className="text-2xl font-tajawal font-bold text-primary mb-4">
                  {isEnglish ? "What's Not Included" : "لا يشمل العرض"}
                </h3>
                <ul className="space-y-2">
                  {text.excludes.map((item, index) => (
                    <li key={index} className="flex items-center text-gray-700 font-tajawal">
                      <span className="mr-2 text-red-500">×</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          {/* Itinerary Section */}
          <div className="max-w-4xl mx-auto mb-16">
            <div className="bg-white/95 rounded-xl p-8 shadow-xl">
              <h2 className="text-3xl font-tajawal font-bold text-primary mb-8 text-center">
                {isEnglish ? "Cruise Itinerary" : "مسار الرحلة"}
              </h2>
              
              <div className="relative">
                {/* Vertical Line */}
                <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-accent"></div>
                
                {/* Itinerary Items */}
                <div className="space-y-8">
                  {text.itinerary.map((stop, index) => (
                    <div key={index} className="relative">
                      {/* Circle Point */}
                      <div className="absolute left-4 md:left-1/2 -translate-x-2 w-4 h-4 bg-accent rounded-full"></div>
                      
                      {/* Content */}
                      <div className={`flex flex-col md:flex-row ${isEnglish ? 'md:items-center' : 'md:items-center md:flex-row-reverse'} gap-8 ml-12 md:ml-0`}>
                        <div className={`md:w-1/2 ${isEnglish ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'}`}>
                          <h3 className="text-xl font-tajawal font-bold text-primary">
                            {stop.day}
                          </h3>
                        </div>
                        <div className={`md:w-1/2 ${isEnglish ? 'md:text-left md:pl-8' : 'md:text-right md:pr-8'}`}>
                          <p className="text-gray-700 font-tajawal">
                            {stop.location}
                          </p>
                        </div>
                      </div>

                      {/* Expandable Section (for future content) */}
                      <button className="mt-2 flex items-center text-accent hover:text-accent/80 transition-colors ml-12 md:ml-0 md:justify-center">
                        <ChevronDown className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

            {/* Book Now Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-white font-tajawal text-xl px-12 py-6"
              >
                {text.buttonText}
              </Button>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BarcelonaCruise;
