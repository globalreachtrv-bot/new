
import { Navbar } from "@/components/Navbar";
import { ServiceCard } from "@/components/ServiceCard";
import { Hotel, Ship, FileText, Car, Package, Heart, MessageCircle, Instagram, X, MapPin, Euro } from "lucide-react";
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

  const offers = [
    "الخطوط الإيطالية: 1600 ريال من الرياض إلى روما",
    "الخطوط القطرية: 2000 ريال إلى بانكوك وبالي",
    "الخطوط البولندية: إلى وارسو من الرياض بـ 1900 ريال",
    "باكيج شهر عسل ماليزيا 5 نجوم لمدة 10 أيام: 8400 ريال (سلنغور - بينانغ - كوالالمبور)",
    "تأجير سيارات فان 7 ركاب من مطار ميونخ",
    "باكجات شهر عسل إلى المالديف لمدة 6 أيام تبدأ من 13 ألف ريال",
    "فنادق القاهرة: كونراد - سوفيتيل الجزيرة - ماريوت عمر الخيام - فيرمونت النيل"
  ];

  const offersEn = [
    "Italian Airlines: SAR 1600 from Riyadh to Rome",
    "Qatar Airways: SAR 2000 to Bangkok and Bali",
    "Polish Airlines: SAR 1900 from Riyadh to Warsaw",
    "Malaysia Honeymoon Package 5-star for 10 days: SAR 8400 (Selangor - Penang - Kuala Lumpur)",
    "7-seater van rental from Munich Airport",
    "Maldives Honeymoon Packages for 6 days starting from SAR 13,000",
    "Cairo Hotels: Conrad - Sofitel El Gezirah - Marriott Omar Khayyam - Fairmont Nile"
  ];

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
          title: "Cruise Trips",
          desc: "Enjoy a luxury cruise between worlds of beauty and luxury"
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
            title: "Cairo Nights",
            price: "5,000 SAR",
            description: "5 days in 5-star hotels",
            image: "/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png"
          },
          {
            title: "Paris Romance",
            price: "3,560 SAR",
            description: "7 days in the city of love",
            image: "https://images.unsplash.com/photo-1431274172761-fca41d930114"
          },
          {
            title: "London Joy",
            price: "7,800 SAR",
            description: "7 days in the city of fog",
            image: "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png"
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
            image: "/lovable-uploads/e67d772c-6261-43b4-aaf8-ba5caaea2a73.png"
          },
          {
            title: "Santorini Romance",
            price: "$2199",
            duration: "6 days",
            description: "Sunset views, luxury spa, wine tasting",
            image: "/lovable-uploads/563c1d72-8f87-4042-a75e-222a603dbcfb.png"
          },
          {
            title: "Bali Bliss",
            price: "$1999",
            duration: "8 days",
            description: "Private beach, cultural tours, couples massage",
            image: "/lovable-uploads/3ae26d5b-0a4b-4110-b167-4c27e79b72a2.png"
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
          title: "رحلات كروز",
          desc: "استمتع برحلة بحرية فاخرة بين عوالم الجمال والرفاهية"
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
            title: "ليالي القاهرة",
            price: "5000 ريال",
            description: "5 أيام في فنادق 5 نجوم",
            image: "/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png"
          },
          {
            title: "رومانسية باريس",
            price: "3560 ريال",
            description: "7 أيام في مدينة الحب",
            image: "https://images.unsplash.com/photo-1431274172761-fca41d930114"
          },
          {
            title: "متعة لندن",
            price: "7800 ريال",
            description: "7 أيام في مدينة الضباب",
            image: "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png"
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
            image: "/lovable-uploads/e67d772c-6261-43b4-aaf8-ba5caaea2a73.png"
          },
          {
            title: "رومانسية سانتوريني",
            price: "$2199",
            duration: "6 أيام",
            description: "مناظر الغروب، سبا فاخر، تذوق النبيذ",
            image: "/lovable-uploads/563c1d72-8f87-4042-a75e-222a603dbcfb.png"
          },
          {
            title: "نعيم بالي",
            price: "$1999",
            duration: "8 أيام",
            description: "شاطئ خاص، جولات ثقافية، مساج للزوجين",
            image: "/lovable-uploads/3ae26d5b-0a4b-4110-b167-4c27e79b72a2.png"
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

  const handleServiceClick = (service: string) => {
    switch (service) {
      case 'visas':
        navigate('/visas');
        break;
      case 'cars':
        navigate('/cars');
        break;
      default:
        navigate('/contact');
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];
  const currentOffers = isEnglish ? offersEn : offers;

  const timelineItems = [
    { 
      country: isEnglish ? "Poland" : "بولندا", 
      date: "10 May",
      color: "from-blue-500/20 to-purple-500/20",
      description: isEnglish ? "Experience the rich history and culture" : "اكتشف التاريخ والثقافة الغنية",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
      price: "899€"
    },
    { 
      country: isEnglish ? "Austria" : "النمسا", 
      date: "15 May",
      color: "from-red-500/20 to-pink-500/20",
      description: isEnglish ? "Discover alpine beauty and classical music" : "اكتشف جمال جبال الألب والموسيقى الكلاسيكية",
      image: "https://images.unsplash.com/photo-1482938289607-e9573fc25ebb",
      price: "1099€"
    },
    { 
      country: isEnglish ? "Italy" : "إيطاليا", 
      date: "20 May",
      color: "from-green-500/20 to-emerald-500/20",
      description: isEnglish ? "Savor authentic cuisine and art" : "استمتع بالمطبخ الأصيل والفن",
      image: "https://images.unsplash.com/photo-1472396961693-142e6e269027",
      price: "999€"
    },
    { 
      country: isEnglish ? "Switzerland" : "سويسرا", 
      date: "25 May",
      color: "from-indigo-500/20 to-sky-500/20",
      description: isEnglish ? "Adventure in the Swiss Alps" : "مغامرة في جبال الألب السويسرية",
      image: "https://images.unsplash.com/photo-1501854140801-50d01698950b",
      price: "1299€"
    },
    { 
      country: isEnglish ? "Spain" : "إسبانيا", 
      date: "30 May",
      color: "from-amber-500/20 to-yellow-500/20",
      description: isEnglish ? "Immerse in vibrant culture" : "انغمس في الثقافة النابضة بالحياة",
      image: "https://images.unsplash.com/photo-1426604966848-d7adac402bff",
      price: "949€"
    },
    { 
      country: isEnglish ? "Germany" : "ألمانيا", 
      date: "5 June",
      color: "from-teal-500/20 to-cyan-500/20",
      description: isEnglish ? "Explore medieval castles" : "اكتشف القلاع القديمة",
      image: "https://images.unsplash.com/photo-1501854140801-50d01698950b",
      price: "1199€"
    },
    { 
      country: isEnglish ? "Russia" : "روسيا",
      date: "10 June",
      color: "from-red-500/20 to-orange-500/20",
      description: isEnglish ? "Discover the rich history and architecture" : "اكتشف التاريخ والعمارة الغنية",
      image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625",
      price: "1099€"
    },
    { 
      country: isEnglish ? "Czech Republic" : "جمهورية التشيك",
      date: "15 June",
      color: "from-blue-500/20 to-indigo-500/20",
      description: isEnglish ? "Experience medieval charm and modern culture" : "استمتع بالسحر القروسطي والثقافة الحديثة",
      image: "https://images.unsplash.com/photo-1527576539890-dfa815648363",
      price: "899€"
    },
    { 
      country: isEnglish ? "Netherlands" : "هولندا",
      date: "20 June",
      color: "from-orange-500/20 to-yellow-500/20",
      description: isEnglish ? "Explore canals, art, and tulip fields" : "اكتشف القنوات والفن وحقول التوليب",
      image: "https://images.unsplash.com/photo-1496307653780-42ee777d4833",
      price: "999€"
    }
  ];

  // Split items into groups of 3
  const groupedItems = timelineItems.reduce((acc, item, index) => {
    const groupIndex = Math.floor(index / 3);
    if (!acc[groupIndex]) acc[groupIndex] = [];
    acc[groupIndex].push(item);
    return acc;
  }, [] as typeof timelineItems[]);

  const handleParisClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate('/paris-offer');
  };

  const handleCairoClick = () => {
    navigate('/cairo-hotels');
  };

  const handleCountryClick = (country: string) => {
    switch (country.toLowerCase()) {
      case 'poland':
      case 'بولندا':
        navigate('/poland-tour');
        break;
      default:
        navigate('/contact');
    }
  };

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
              className="text-xl md:text-2xl text-gray-100 font-tajawal max-w-3xl mx-auto mb-6 leading-relaxed"
            >
              {text.hero.subtitle}
            </motion.p>

            {/* News Ticker */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative w-full max-w-5xl mx-auto bg-white/10 backdrop-blur-md rounded-xl p-4 overflow-hidden"
            >
              <div className="flex items-center gap-2 animate-[slide_60s_linear_infinite]">
                {currentOffers.map((offer, index) => (
                  <div 
                    key={index}
                    className="flex-shrink-0 whitespace-nowrap px-4"
                  >
                    <span className="text-[#ea384c] font-bold text-xl bg-gradient-to-r from-[#ea384c] to-[#F97316] bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(234,56,76,0.5)] animate-pulse">
                      {isEnglish ? "Offers" : "عروض"}
                    </span>
                    <span className="text-white text-lg mr-2">{offer}</span>
                    {index !== currentOffers.length - 1 && (
                      <span className="text-accent mx-4">|</span>
                    )}
                  </div>
                ))}
                {/* Duplicate for seamless loop */}
                {currentOffers.map((offer, index) => (
                  <div 
                    key={`duplicate-${index}`}
                    className="flex-shrink-0 whitespace-nowrap px-4"
                  >
                    <span className="text-[#ea384c] font-bold text-xl bg-gradient-to-r from-[#ea384c] to-[#F97316] bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(234,56,76,0.5)] animate-pulse">
                      {isEnglish ? "Offers" : "عروض"}
                    </span>
                    <span className="text-white text-lg mr-2">{offer}</span>
                    {index !== currentOffers.length - 1 && (
                      <span className="text-accent mx-4">|</span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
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
                icon={<Ship className="w-8 h-8 text-accent" />}
              />
              <ServiceCard
                title={text.services.visa.title}
                description={text.services.visa.desc}
                icon={<FileText className="w-8 h-8 text-accent" />}
                onClick={() => handleServiceClick('visas')}
              />
              <ServiceCard
                title={text.services.car.title}
                description={text.services.car.desc}
                icon={<Car className="w-8 h-8 text-accent" />}
                onClick={() => handleServiceClick('cars')}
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
              <h2 className="text-4xl font-tajawal font-bold text-white text-center">
                {text.hotDeals.title}
              </h2>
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
                  onClick={deal.title === (isEnglish ? "Paris Romance" : "رومانسية باريس") ? handleParisClick : deal.title === (isEnglish ? "Cairo Nights" : "ليالي القاهرة") ? handleCairoClick : () => navigate('/contact')}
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
                    onClick={() => navigate('/maldives-offer')}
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
            <h2 className="text-5xl font-tajawal font-bold text-white text-center mb-16">
              {isEnglish ? "Europe Packages" : "باقات أوروبا"}
            </h2>

            {/* Destinations Grid */}
            <div className="space-y-16">
              {groupedItems.map((group, groupIndex) => (
                <div key={groupIndex} className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {group.map((item, index) => (
                    <motion.div
                      key={item.country}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.2 }}
                      whileHover={{ scale: 1.05 }}
                      className={`bg-gradient-to-br ${item.color} backdrop-blur-md rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer`}
                      onClick={() => handleCountryClick(item.country)}
                    >
                      {/* Image Section */}
                      <div className="relative h-48 overflow-hidden">
                        <motion.div
                          className="absolute inset-0 bg-cover bg-center"
                          whileHover={{ scale: 1.1 }}
                          style={{ backgroundImage: `url(${item.image})` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50" />
                        <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                          <p className="text-white font-bold flex items-center gap-2">
                            <Euro className="w-4 h-4" />
                            {item.price}
                          </p>
                        </div>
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
                        <Button 
                          onClick={() => navigate('/contact')}
                          className="w-full bg-white/10 hover:bg-white/20 text-white font-tajawal"
                        >
                          {isEnglish ? "Book Now" : "احجز الآن"}
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ))}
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

        {/* Footer with Social Media Icons */}
        <footer className="py-12 bg-black/80">
          <div className="container mx-auto text-center">
            <div className="flex justify-center gap-6 mb-6">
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
            <p className="text-white/80 font-tajawal text-sm">
              © 2025 فرسان نجد للسياحة والسفر fursnajd كل الحقوق محفوظة
            </p>
          </div>
        </footer>

        {/* Social Media Icons in Fixed Footer */}
        <div className="fixed bottom-0 left-0 right-0 py-6 bg-gradient-to-t from-black/80 to-transparent pointer-events-none">
          <div className="container mx-auto">
            <div className="flex justify-center gap-6 pointer-events-auto">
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
        </div>
      </div>
    </div>
  );
};

export default Index;
