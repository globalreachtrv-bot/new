import { useContext } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { HotDealsSection } from "@/components/home/HotDealsSection";
import { TimelineSection } from "@/components/home/TimelineSection";
import { ContactSection } from "@/components/home/ContactSection";
import { FooterSection } from "@/components/home/FooterSection";

const Index = () => {
  const { isEnglish } = useContext(LanguageContext);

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

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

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
        <HeroSection text={text} />
        <ServicesSection text={text} />
        <HotDealsSection text={text} />
        <TimelineSection />
        <ContactSection text={text} />
        <FooterSection />
      </div>
    </div>
  );
};

export default Index;
