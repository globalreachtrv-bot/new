
import { LanguageContext } from "../App";
import { useContext } from "react";

export const useHomeContent = () => {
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
      asiaPackages: {
        title: "Asia Packages",
        packages: [
          {
            title: "Indonesia Paradise",
            price: "12,000 SAR",
            description: "7 days in luxury water villas",
            image: "/lovable-uploads/27e06fe7-ae67-4c17-9b9a-3eb677955255.png"
          },
          {
            title: "Thailand Adventure",
            price: "9,500 SAR",
            description: "10 days in the land of smiles with luxury resort and tours",
            image: "/lovable-uploads/e2019119-7b45-4c69-9243-c436f13e1acf.png"
          },
          {
            title: "Malaysia Experience",
            price: "7,800 SAR",
            description: "5 days in the jewel of Asia with luxury stays and attractions",
            image: "/lovable-uploads/e52fd395-0a47-46cb-bf81-9c2d1234512c.png"
          },
          {
            title: "Singapore Discovery",
            price: "8,900 SAR",
            description: "6 days exploring the modern city-state with luxury accommodations",
            image: "/lovable-uploads/54cd758a-9fe8-4d1f-b2ff-11679f61fc83.png"
          }
        ]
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
            title: "Russia Beauty",
            price: "8,900 SAR",
            description: "10 days exploring Russian landmarks",
            image: "https://images.unsplash.com/photo-1513326738677-b964603b136d"
          },
          {
            title: "London Joy",
            price: "7,800 SAR",
            description: "7 days in the city of fog",
            image: "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png"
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
      asiaPackages: {
        title: "باقات آسيا",
        packages: [
          {
            title: "إندونيسيا",
            price: "12,000 ريال",
            description: "7 أيام في جزر إندونيسيا الساحرة مع إقامة فاخرة في منتجع على الماء",
            image: "/lovable-uploads/27e06fe7-ae67-4c17-9b9a-3eb677955255.png"
          },
          {
            title: "تايلند",
            price: "9,500 ريال",
            description: "10 أيام في مملكة الابتسامات مع إقامة في منتجع فاخر وجولات سياحية",
            image: "/lovable-uploads/e2019119-7b45-4c69-9243-c436f13e1acf.png"
          },
          {
            title: "ماليزيا",
            price: "7,800 ريال",
            description: "5 أيام في جوهرة آسيا مع إقامة فاخرة وتذاكر المعالم السياحية",
            image: "/lovable-uploads/e52fd395-0a47-46cb-bf81-9c2d1234512c.png"
          },
          {
            title: "سنغافورة",
            price: "8,900 ريال",
            description: "6 أيام في المدينة العصرية مع إقامة فاخرة واستكشاف المعالم",
            image: "/lovable-uploads/54cd758a-9fe8-4d1f-b2ff-11679f61fc83.png"
          }
        ]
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
            title: "جمال روسيا",
            price: "8900 ريال",
            description: "10 أيام في استكشاف معالم روسيا",
            image: "https://images.unsplash.com/photo-1513326738677-b964603b136d"
          },
          {
            title: "متعة لندن",
            price: "7800 ريال",
            description: "7 أيام في مدينة الضباب",
            image: "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png"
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

  const islandPackages = {
    title: isEnglish ? "Island Paradise" : "جنة الجزر",
    packages: [
      {
        title: isEnglish ? "Maldives Dream" : "حلم المالديف",
        description: isEnglish ? "7 days in water villas" : "7 أيام في فلل مائية",
        price: isEnglish ? "9,500 SAR" : "9,500 ريال",
        image: "/lovable-uploads/c32f7916-1d6e-4ce7-bc0c-8970a76a0f2d.png"
      },
      {
        title: isEnglish ? "Bali Serenity" : "سحر بالي",
        description: isEnglish ? "10 days of pure relaxation" : "10 أيام من الاسترخاء",
        price: isEnglish ? "8,900 SAR" : "8,900 ريال",
        image: "/lovable-uploads/74515925-0966-4196-9d4f-5fd74da5738a.png"
      },
      {
        title: isEnglish ? "Mauritius Magic" : "سحر موريشيوس",
        description: isEnglish ? "5 days in paradise" : "5 أيام في الجنة",
        price: isEnglish ? "7,200 SAR" : "7,200 ريال",
        image: "/lovable-uploads/9a3444c2-f6c4-4322-af4c-88f18f9c836d.png"
      },
      {
        title: isEnglish ? "Seychelles Wonder" : "روعة السيشل",
        description: isEnglish ? "8 days of luxury" : "8 أيام من الفخامة",
        price: isEnglish ? "10,500 SAR" : "10,500 ريال",
        image: "/lovable-uploads/616930b4-8c8f-4d4c-a5ba-83962c657cae.png"
      }
    ]
  };

  return {
    content: isEnglish ? content.en : content.ar,
    islandPackages
  };
};
