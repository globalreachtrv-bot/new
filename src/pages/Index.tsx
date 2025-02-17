import { Navbar } from "@/components/Navbar";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { LanguageContext } from "../App";
import { MessageCircle } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { HotDealsSection } from "@/components/home/HotDealsSection";
import { SocialFooter } from "@/components/home/SocialFooter";
import { Hotel, Ship, FileText, Car, Package, Heart, MessageCircle as MessageCircleIcon, Instagram, X, MapPin, Euro } from "lucide-react";
import { motion } from "framer-motion";

const Index = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const whatsappNumber = "966535199242";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  // تعريف كل الدوال أولاً
  const handleServiceClick = (service: string) => {
    switch (service) {
      case 'hotels':
        navigate('/hotels');
        break;
      case 'flights':
        navigate('/flights');
        break;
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

  const handleSantoriniClick = () => {
    navigate('/santorini-resorts');
  };

  const handleLondonClick = () => {
    navigate('/london-tour');
  };

  const handleParisClick = () => {
    navigate('/paris-offer');
  };

  const handleCairoClick = () => {
    navigate('/cairo-hotels');
  };

  const handleBaliClick = () => {
    navigate('/bali-resorts');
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

  // تعريف المحتوى بعد تعريف الدوال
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
            title: "London Joy",
            price: "7,800 SAR",
            description: "7 days in the city of fog",
            image: "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png",
            onClick: handleLondonClick
          },
          {
            title: "Paris Romance",
            price: "3,560 SAR",
            description: "7 days in the city of love",
            image: "https://images.unsplash.com/photo-1431274172761-fca41d930114",
            onClick: handleParisClick
          },
          {
            title: "Cairo Nights",
            price: "5,000 SAR",
            description: "5 days in 5-star hotels",
            image: "/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png",
            onClick: handleCairoClick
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
            title: "متعة لندن",
            price: "7800 ريال",
            description: "7 أيام في مدينة الضباب",
            image: "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png",
            onClick: handleLondonClick
          },
          {
            title: "رومانسية باريس",
            price: "3560 ريال",
            description: "7 أيام في مدينة الحب",
            image: "https://images.unsplash.com/photo-1431274172761-fca41d930114",
            onClick: handleParisClick
          },
          {
            title: "ليالي القاهرة",
            price: "5000 ريال",
            description: "5 أيام في فنادق 5 نجوم",
            image: "/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png",
            onClick: handleCairoClick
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
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
      
      <div className="relative">
        <Navbar />
        
        <HeroSection 
          title={text.hero.title}
          subtitle={text.hero.subtitle}
          offers={currentOffers}
        />

        <ServicesSection 
          title={text.services.title}
          services={text.services}
          onServiceClick={handleServiceClick}
        />

        <HotDealsSection 
          title={text.hotDeals.title}
          deals={text.hotDeals.packages}
        />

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

        <SocialFooter />
      </div>
    </div>
  );
};

export default Index;
