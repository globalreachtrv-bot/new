
import { Navbar } from "@/components/Navbar";
import { ServiceCard } from "@/components/ServiceCard";
import { Hotel, Plane, FileText, Car, Package, Star, Heart, MessageCircle, Instagram, X, MapPin } from "lucide-react";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { LanguageContext } from "../App";
import { motion } from "framer-motion";

const Index = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const whatsappNumber = "966535199242";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  const content = {
    en: {
      hero: {
        title: "Discover the World with Us",
        subtitle: "We provide comprehensive travel services for an unforgettable journey"
      },
      services: {
        title: "Our Services",
        hotel: {
          title: "Hotel Booking",
          desc: "Choose from thousands of hotels worldwide at the best prices"
        },
        flight: {
          title: "Flight Booking",
          desc: "Book your flight with top international airlines"
        },
        visa: {
          title: "Visas",
          desc: "We help you obtain travel visas easily"
        },
        car: {
          title: "Car Rental",
          desc: "Rent your favorite car anywhere in the world"
        },
        package: {
          title: "Travel Packages",
          desc: "Complete travel packages including flights, hotels, and activities"
        }
      },
      hotDeals: {
        title: "Deal Of Month",
        packages: [
          {
            title: "Dubai Adventure",
            price: "$899",
            description: "5 days in Dubai with desert safari",
            image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c"
          },
          {
            title: "Paris Romance",
            price: "$1299",
            description: "7 days in the city of love",
            image: "https://images.unsplash.com/photo-1431274172761-fca41d930114"
          },
          {
            title: "Turkish Delight",
            price: "$999",
            description: "6 days exploring Istanbul",
            image: "https://images.unsplash.com/photo-1527838832700-5059252407fa"
          }
        ]
      },
      honeymoon: {
        title: "Special Island Honeymoon Packages",
        subtitle: "Begin your forever with an unforgettable journey",
        packages: [
          {
            title: "Maldives Dream",
            price: "$2499",
            duration: "7 days",
            description: "Crystal clear waters, private villa, romantic dinners",
            image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05"
          },
          {
            title: "Santorini Romance",
            price: "$2199",
            duration: "6 days",
            description: "Sunset views, luxury spa, wine tasting",
            image: "https://images.unsplash.com/photo-1472396961693-142e6e269027"
          },
          {
            title: "Bali Bliss",
            price: "$1999",
            duration: "8 days",
            description: "Private beach, cultural tours, couples massage",
            image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb"
          }
        ]
      },
      contact: {
        title: "Contact Us",
        subtitle: "We're here to help you plan your next trip",
        button: "Contact Us",
        whatsapp: "Chat with us on WhatsApp"
      }
    },
    ar: {
      hero: {
        title: "اكتشف العالم معنا",
        subtitle: "نقدم لك خدمات سفر متكاملة لتستمتع برحلة لا تُنسى"
      },
      services: {
        title: "خدماتنا",
        hotel: {
          title: "حجز الفنادق",
          desc: "اختر من بين آلاف الفنادق حول العالم بأفضل الأسعار"
        },
        flight: {
          title: "حجز الطيران",
          desc: "احجز رحلتك مع أفضل شركات الطيران العالمية"
        },
        visa: {
          title: "التأشيرات",
          desc: "نساعدك في الحصول على تأشيرات السفر بسهولة"
        },
        car: {
          title: "تأجير السيارات",
          desc: "استأجر سيارتك المفضلة في أي مكان حول العالم"
        },
        package: {
          title: "الباقات السياحية",
          desc: "باقات سفر متكاملة تشمل الطيران والفنادق والأنشطة"
        }
      },
      hotDeals: {
        title: "عرض الشهر",
        packages: [
          {
            title: "مغامرة دبي",
            price: "$899",
            description: "5 أيام في دبي مع سفاري الصحراء",
            image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c"
          },
          {
            title: "رومانسية باريس",
            price: "$1299",
            description: "7 أيام في مدينة الحب",
            image: "https://images.unsplash.com/photo-1431274172761-fca41d930114"
          },
          {
            title: "متعة تركيا",
            price: "$999",
            description: "6 أيام في اسطنبول",
            image: "https://images.unsplash.com/photo-1527838832700-5059252407fa"
          }
        ]
      },
      honeymoon: {
        title: "عروض خاصة شهر العسل جزر",
        subtitle: "ابدأ حياتكم معاً برحلة لا تُنسى",
        packages: [
          {
            title: "حلم المالديف",
            price: "$2499",
            duration: "7 أيام",
            description: "مياه صافية، فيلا خاصة، عشاء رومانسي",
            image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05"
          },
          {
            title: "رومانسية سانتوريني",
            price: "$2199",
            duration: "6 أيام",
            description: "مناظر الغروب، سبا فاخر، تذوق النبيذ",
            image: "https://images.unsplash.com/photo-1472396961693-142e6e269027"
          },
          {
            title: "نعيم بالي",
            price: "$1999",
            duration: "8 أيام",
            description: "شاطئ خاص، جولات ثقافية، مساج للزوجين",
            image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb"
          }
        ]
      },
      contact: {
        title: "تواصل معنا",
        subtitle: "نحن هنا لمساعدتك في تخطيط رحلتك القادمة",
        button: "اتصل بنا",
        whatsapp: "راسلنا عبر الواتساب"
      }
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  const timelineItems = [
    { 
      country: "Poland", 
      date: "10 May",
      color: "from-blue-500/20 to-purple-500/20",
      description: "Experience the rich history and culture",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e"
    },
    { 
      country: "Austria", 
      date: "15 May",
      color: "from-red-500/20 to-pink-500/20",
      description: "Discover alpine beauty and classical music",
      image: "https://images.unsplash.com/photo-1482938289607-e9573fc25ebb"
    },
    { 
      country: "Italy", 
      date: "20 May",
      color: "from-green-500/20 to-emerald-500/20",
      description: "Savor authentic cuisine and art",
      image: "https://images.unsplash.com/photo-1472396961693-142e6e269027"
    },
    { 
      country: "Switzerland", 
      date: "25 May",
      color: "from-indigo-500/20 to-sky-500/20",
      description: "Adventure in the Swiss Alps",
      image: "https://images.unsplash.com/photo-1501854140801-50d01698950b"
    },
    { 
      country: "Spain", 
      date: "30 May",
      color: "from-amber-500/20 to-yellow-500/20",
      description: "Immerse in vibrant culture",
      image: "https://images.unsplash.com/photo-1426604966848-d7adac402bff"
    },
    { 
      country: "Germany", 
      date: "5 June",
      color: "from-teal-500/20 to-cyan-500/20",
      description: "Explore medieval castles",
      image: "https://images.unsplash.com/photo-1501854140801-50d01698950b"
    },
  ];

  return (
    <div 
      className="min-h-screen relative"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
      
      {/* Content */}
      <div className="relative">
        <Navbar />
        
        {/* Hero Section */}
        <section className="pt-40 pb-32 px-4">
          <div className="container mx-auto text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-6xl font-tajawal font-bold text-white mb-8 leading-tight"
            >
              {text.hero.title}
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-gray-100 font-tajawal max-w-3xl mx-auto mb-12 leading-relaxed"
            >
              {text.hero.subtitle}
            </motion.p>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-24 px-4 bg-white/5 backdrop-blur-md">
          <div className="container mx-auto">
            <h2 className="text-4xl font-tajawal font-bold text-white text-center mb-16">
              {text.services.title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
              <ServiceCard
                title={text.services.hotel.title}
                description={text.services.hotel.desc}
                icon={<Hotel className="w-8 h-8 text-accent" />}
              />
              <ServiceCard
                title={text.services.flight.title}
                description={text.services.flight.desc}
                icon={<Plane className="w-8 h-8 text-accent" />}
              />
              <ServiceCard
                title={text.services.visa.title}
                description={text.services.visa.desc}
                icon={<FileText className="w-8 h-8 text-accent" />}
              />
              <ServiceCard
                title={text.services.car.title}
                description={text.services.car.desc}
                icon={<Car className="w-8 h-8 text-accent" />}
              />
              <ServiceCard
                title={text.services.package.title}
                description={text.services.package.desc}
                icon={<Package className="w-8 h-8 text-accent" />}
              />
            </div>
          </div>
        </section>

        {/* Deal of Month Section */}
        <section className="py-24 px-4 bg-gradient-to-b from-transparent via-black/30 to-transparent backdrop-blur-sm">
          <div className="container mx-auto">
            <div className="flex items-center justify-center gap-6 mb-16">
              <motion.div
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Star className="w-16 h-16 text-yellow-400" />
              </motion.div>
              <h2 className="text-4xl font-tajawal font-bold text-white text-center">
                {text.hotDeals.title}
              </h2>
              <motion.div
                initial={{ rotate: 0 }}
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Star className="w-16 h-16 text-yellow-400" />
              </motion.div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {text.hotDeals.packages.map((deal, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-2xl hover:shadow-3xl transition-all overflow-hidden border border-white/10"
                >
                  <div 
                    className="w-full h-56 mb-6 rounded-xl overflow-hidden"
                    style={{
                      backgroundImage: `url(${deal.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}
                  />
                  <h3 className="text-3xl font-tajawal font-bold text-white mb-4">{deal.title}</h3>
                  <p className="text-gray-200 font-tajawal mb-6 text-lg">{deal.description}</p>
                  <p className="text-4xl font-bold text-accent mb-6">{deal.price}</p>
                  <Button 
                    onClick={() => navigate('/contact')}
                    className="w-full bg-accent hover:bg-accent/90 text-white font-tajawal font-medium text-lg py-6 rounded-xl transition-colors"
                  >
                    {isEnglish ? "Book Now" : "احجز الآن"}
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Honeymoon Section */}
        <section className="py-24 px-4 bg-gradient-to-b from-transparent via-black/30 to-transparent backdrop-blur-sm">
          <div className="container mx-auto">
            <div className="flex flex-col items-center justify-center mb-16">
              <motion.div
                initial={{ scale: 1 }}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="relative mb-8"
              >
                <Star className="w-32 h-32 text-yellow-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                <Heart className="w-16 h-16 text-pink-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </motion.div>
              <h2 className="text-5xl font-tajawal font-bold text-white text-center mb-6">
                {text.honeymoon.title}
              </h2>
              <p className="text-2xl text-gray-200 font-tajawal max-w-3xl text-center leading-relaxed">
                {text.honeymoon.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {text.honeymoon.packages.map((package_, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 shadow-2xl hover:shadow-3xl transition-all"
                >
                  <div className="aspect-square relative overflow-hidden">
                    <motion.div 
                      className="absolute inset-0 bg-cover bg-center"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      style={{ 
                        backgroundImage: `url(${package_.image})`,
                        backgroundPosition: 'center'
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-3xl font-tajawal font-bold text-white mb-2">
                        {package_.title}
                      </h3>
                      <p className="text-xl text-accent font-tajawal">
                        {package_.duration}
                      </p>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <p className="text-xl text-gray-200 font-tajawal mb-6 leading-relaxed">
                      {package_.description}
                    </p>
                    <div className="space-y-4">
                      <p className="text-4xl font-bold text-accent text-center">
                        {package_.price}
                      </p>
                      <Button 
                        onClick={() => navigate('/contact')}
                        className="w-full bg-accent hover:bg-accent/90 text-white font-tajawal font-medium text-lg py-6 rounded-xl transition-colors"
                      >
                        {isEnglish ? "Book Your Honeymoon" : "احجز شهر العسل"}
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-24 px-4 bg-black/30 backdrop-blur-sm">
          <div className="container mx-auto">
            {/* Burning Star */}
            <motion.div 
              className="flex justify-center mb-16"
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360],
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              <div className="relative">
                <Star className="w-32 h-32 text-yellow-400 absolute" />
                <motion.div
                  className="absolute inset-0"
                  animate={{
                    opacity: [0.5, 1, 0.5],
                    scale: [0.8, 1.1, 0.8],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Star className="w-32 h-32 text-orange-500 blur-sm" />
                </motion.div>
              </div>
            </motion.div>

            {/* Timeline */}
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-white/20" />
              
              {/* Timeline Items */}
              <div className="space-y-24">
                {timelineItems.map((item, index) => (
                  <motion.div
                    key={item.country}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2 }}
                    className={`flex items-center ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}
                  >
                    {/* Content */}
                    <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'pl-8'}`}>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className={`bg-gradient-to-br ${item.color} backdrop-blur-md rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden`}
                      >
                        {/* Image Section */}
                        <div className="relative h-48 overflow-hidden">
                          <motion.div
                            className="absolute inset-0 bg-cover bg-center"
                            whileHover={{ scale: 1.1 }}
                            style={{ backgroundImage: `url(${item.image})` }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50" />
                        </div>

                        {/* Content Section */}
                        <div className="p-8">
                          <div className="flex items-center gap-4 justify-center mb-6">
                            <div className="bg-white/10 p-3 rounded-xl">
                              <MapPin className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-3xl font-tajawal font-bold text-white">
                              {item.country}
                            </h3>
                          </div>
                          <p className="text-xl text-white/90 font-tajawal mb-4">{item.date}</p>
                          <p className="text-lg text-white/80 font-tajawal mb-6">{item.description}</p>
                          <div className="mt-4 flex justify-center">
                            <div className="bg-white/10 p-4 rounded-xl transform rotate-12 hover:rotate-0 transition-transform duration-300">
                              <Package className="w-12 h-12 text-white" />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </div>

                    {/* Center Point */}
                    <div className="w-2/12 flex justify-center">
                      <motion.div 
                        whileHover={{ scale: 1.2 }}
                        className={`w-8 h-8 bg-gradient-to-br ${item.color} rounded-full relative z-10 border-2 border-white/20 shadow-lg`}
                      />
                    </div>

                    {/* Empty Space for Alternate Layout */}
                    <div className="w-5/12" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-24 px-4 bg-black/70">
          <div className="container mx-auto text-center">
            <h2 className="text-4xl font-tajawal font-bold text-white mb-8">
              {text.contact.title}
            </h2>
            <p className="text-2xl text-gray-200 font-tajawal mb-12 max-w-2xl mx-auto">
              {text.contact.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button 
                onClick={() => navigate('/contact')}
                className="bg-accent hover:bg-accent/90 text-white font-tajawal font-medium text-xl px-12 py-6 h-[72px] min-w-[240px] rounded-xl transition-colors"
              >
                {text.contact.button}
              </Button>
              
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20BA56] text-white font-tajawal font-medium text-xl px-12 py-6 h-[72px] min-w-[240px] rounded-xl transition-colors"
              >
                <MessageCircle className="w-6 h-6" />
                <span>{text.contact.whatsapp}</span>
              </a>
            </div>
          </div>
        </section>

        {/* Social Media Icons */}
        <footer className="fixed bottom-0 left-0 right-0 py-6 bg-gradient-to-t from-black/80 to-transparent">
          <div className="container mx-auto">
            <div className="flex justify-center gap-6">
              <a
                href="https://www.instagram.com/fursanajd/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
              >
                <Instagram className="w-6 h-6 text-white" />
              </a>
              <a
                href="https://x.com/fursnajd"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
              >
                <X className="w-6 h-6 text-white" />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
