import { Navbar } from "@/components/Navbar";
import { useContext } from "react";
import { LanguageContext } from "../App";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { DealsSection } from "@/components/home/DealsSection";
import { TimelineSection } from "@/components/home/TimelineSection";
import { ContactSection } from "@/components/home/ContactSection";
import { Footer } from "@/components/home/Footer";

const Index = () => {
  const { isEnglish } = useContext(LanguageContext);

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
        <HeroSection text={text} currentOffers={currentOffers} isEnglish={isEnglish} />
        <ServicesSection text={text} />
        <DealsSection text={text} isEnglish={isEnglish} />
        <TimelineSection timelineItems={timelineItems} isEnglish={isEnglish} />
        <ContactSection text={text} whatsappLink={whatsappLink} />
        <Footer />
      </div>
    </div>
  );
};

export default Index;
