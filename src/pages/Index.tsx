import { Navbar } from "@/components/Navbar";
import { ServiceCard } from "@/components/ServiceCard";
import { HotelGrid } from "@/components/hotels/HotelGrid";
import { VisaCard } from "@/components/visa/VisaCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, Globe2, Hotel, MapPin, Ticket } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { LanguageContext } from "../App";

const Index = () => {
  const navigate = useNavigate();
  const { isEnglish } = useContext(LanguageContext);

  const handleCountryClick = (country: string) => {
    switch (country.toLowerCase()) {
      case 'poland':
      case 'بولندا':
        navigate('/poland-tour');
        break;
      case 'santorini':
      case 'سانتوريني':
        navigate('/santorini-romance');
        break;
      default:
        navigate('/contact');
    }
  };

  const content = {
    en: {
      title: "Explore the World with Fursan Travel",
      subtitle: "Your journey begins here. Discover amazing destinations and experiences.",
      services: [
        {
          title: "Book Flights",
          description: "Find the best deals on flights to destinations worldwide.",
          icon: <Globe2 className="w-8 h-8 text-accent" />,
          onClick: () => navigate('/contact')
        },
        {
          title: "Find Hotels",
          description: "Discover comfortable accommodations for your next adventure.",
          icon: <Hotel className="w-8 h-8 text-accent" />,
          onClick: () => navigate('/hotels')
        },
        {
          title: "Visa Services",
          description: "Let us handle your visa application for a hassle-free experience.",
          icon: <Ticket className="w-8 h-8 text-accent" />,
          onClick: () => navigate('/visa')
        }
      ],
      featuredHotels: {
        title: "Featured Hotels",
        subtitle: "Discover our handpicked selection of hotels for an unforgettable stay.",
        bookNow: "Book Now",
        hotels: [
          {
            title: "Ritz-Carlton, Riyadh",
            stars: 5,
            description: "Experience unparalleled luxury in the heart of Riyadh.",
            images: ["/lovable-uploads/099a999f-8a04-4692-833a-0005c4699999.png"],
            price: "1,500 SAR"
          },
          {
            title: "Four Seasons Hotel Cairo at Nile Plaza",
            stars: 5,
            description: "Enjoy breathtaking views of the Nile from this iconic hotel.",
            images: ["/lovable-uploads/69431513-7a99-499d-bb41-926969133293.png"],
            price: "2,000 SAR"
          }
        ]
      },
      visaOffers: {
        title: "Exclusive Visa Offers",
        subtitle: "Get your visa quickly and easily with our special offers.",
        offers: [
          {
            title: "Schengen Visa",
            description: "Explore Europe with a Schengen Visa.",
            price: "$150",
            duration: "90 Days",
            image: "/lovable-uploads/6999c559-b063-4526-8492-698495969999.png",
            onClick: () => navigate('/contact')
          },
          {
            title: "UK Visa",
            description: "Visit the United Kingdom with our visa services.",
            price: "$200",
            duration: "180 Days",
            image: "/lovable-uploads/6999c559-b063-4526-8492-698495969999.png",
            onClick: () => navigate('/contact')
          },
          {
            title: "Romance in Santorini\n6 Days",
            description: "Sunset views, luxury spas, wine tasting",
            price: "$2199",
            duration: "7 Days",
            image: "/lovable-uploads/6999c559-b063-4526-8492-698495969999.png",
            onClick: () => handleCountryClick('santorini')
          }
        ]
      },
      travelInspiration: {
        title: "Travel Inspiration",
        subtitle: "Explore destinations and plan your next adventure.",
        countries: [
          {
            name: "Poland",
            image: "/lovable-uploads/6999c559-b063-4526-8492-698495969999.png",
            onClick: () => handleCountryClick('poland')
          },
          {
            name: "Switzerland",
            image: "/lovable-uploads/6999c559-b063-4526-8492-698495969999.png",
            onClick: () => navigate('/contact')
          },
          {
            name: "Maldives",
            image: "/lovable-uploads/6999c559-b063-4526-8492-698495969999.png",
            onClick: () => navigate('/contact')
          }
        ]
      }
    },
    ar: {
      title: "استكشف العالم مع فرسان للسفر",
      subtitle: "تبدأ رحلتك هنا. اكتشف وجهات وتجارب مذهلة.",
      services: [
        {
          title: "حجز الرحلات الجوية",
          description: "اعثر على أفضل العروض على الرحلات الجوية إلى وجهات حول العالم.",
          icon: <Globe2 className="w-8 h-8 text-accent" />,
          onClick: () => navigate('/contact')
        },
        {
          title: "البحث عن فنادق",
          description: "اكتشف أماكن إقامة مريحة لمغامرتك القادمة.",
          icon: <Hotel className="w-8 h-8 text-accent" />,
          onClick: () => navigate('/hotels')
        },
        {
          title: "خدمات التأشيرة",
          description: "دعنا نتعامل مع طلب التأشيرة الخاص بك لتجربة خالية من المتاعب.",
          icon: <Ticket className="w-8 h-8 text-accent" />,
          onClick: () => navigate('/visa')
        }
      ],
      featuredHotels: {
        title: "الفنادق المميزة",
        subtitle: "اكتشف مجموعتنا المختارة من الفنادق لإقامة لا تُنسى.",
        bookNow: "احجز الآن",
        hotels: [
          {
            title: "فندق ريتز كارلتون، الرياض",
            stars: 5,
            description: "استمتع بفخامة لا مثيل لها في قلب الرياض.",
            images: ["/lovable-uploads/099a999f-8a04-4692-833a-0005c4699999.png"],
            price: "1,500 ريال"
          },
          {
            title: "فندق فور سيزونز القاهرة في نايل بلازا",
            stars: 5,
            description: "استمتع بإطلالات خلابة على النيل من هذا الفندق الشهير.",
            images: ["/lovable-uploads/69431513-7a99-499d-bb41-926969133293.png"],
            price: "2,000 ريال"
          }
        ]
      },
      visaOffers: {
        title: "عروض التأشيرة الحصرية",
        subtitle: "احصل على التأشيرة الخاصة بك بسرعة وسهولة من خلال عروضنا الخاصة.",
        offers: [
          {
            title: "تأشيرة شنغن",
            description: "استكشف أوروبا مع تأشيرة شنغن.",
            price: "150 دولارًا",
            duration: "90 يومًا",
            image: "/lovable-uploads/6999c559-b063-4526-8492-698495969999.png",
            onClick: () => navigate('/contact')
          },
          {
            title: "تأشيرة المملكة المتحدة",
            description: "قم بزيارة المملكة المتحدة من خلال خدمات التأشيرة الخاصة بنا.",
            price: "200 دولارًا",
            duration: "180 يومًا",
            image: "/lovable-uploads/6999c559-b063-4526-8492-698495969999.png",
            onClick: () => navigate('/contact')
          },
           {
            title: "رومانسية في سانتوريني\n6 أيام",
            description: "مناظر الغروب، سبا فاخر، تذوق النبيذ",
            price: "2199 دولارًا",
            duration: "7 أيام",
            image: "/lovable-uploads/6999c559-b063-4526-8492-698495969999.png",
            onClick: () => handleCountryClick('santorini')
          }
        ]
      },
      travelInspiration: {
        title: "إلهام السفر",
        subtitle: "استكشف الوجهات وخطط لمغامرتك القادمة.",
        countries: [
          {
            name: "بولندا",
            image: "/lovable-uploads/6999c559-b063-4526-8492-698495969999.png",
            onClick: () => handleCountryClick('poland')
          },
          {
            name: "سويسرا",
            image: "/lovable-uploads/6999c559-b063-4526-8492-698495969999.png",
            onClick: () => navigate('/contact')
          },
          {
            name: "جزر المالديف",
            image: "/lovable-uploads/6999c559-b063-4526-8492-698495969999.png",
            onClick: () => navigate('/contact')
          }
        ]
      }
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <header className="relative h-[600px] md:h-[700px] overflow-hidden">
        <img
          src="/lovable-uploads/6999c559-b063-4526-8492-698495969999.png"
          alt="Hero Banner"
          className="w-full h-full object-cover object-center absolute top-0 left-0"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center text-white"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-tajawal mb-4">
              {text.title}
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl font-tajawal">
              {text.subtitle}
            </p>
            <Button className="mt-8 py-3 px-8 text-lg font-tajawal" onClick={() => navigate('/contact')}>
              {isEnglish ? "Contact Us" : "اتصل بنا"} <ArrowRight className="mr-2" />
            </Button>
          </motion.div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        {/* Services Section */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold font-tajawal text-primary mb-4">
              {isEnglish ? "Our Services" : "خدماتنا"}
            </h2>
            <p className="text-gray-600 font-tajawal">
              {isEnglish ? "Explore our range of travel services designed to make your journey unforgettable." : "اكتشف مجموعتنا من خدمات السفر المصممة لجعل رحلتك لا تُنسى."}
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {text.services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </section>

        {/* Featured Hotels Section */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold font-tajawal text-primary mb-4">
              {text.featuredHotels.title}
            </h2>
            <p className="text-gray-600 font-tajawal">
              {text.featuredHotels.subtitle}
            </p>
          </motion.div>
          <HotelGrid
            hotels={text.featuredHotels.hotels}
            onBookNow={() => navigate('/contact')}
            bookNowText={text.featuredHotels.bookNow}
          />
        </section>

        {/* Visa Offers Section */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold font-tajawal text-primary mb-4">
              {text.visaOffers.title}
            </h2>
            <p className="text-gray-600 font-tajawal">
              {text.visaOffers.subtitle}
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {text.visaOffers.offers.map((offer, index) => (
              <VisaCard key={index} {...offer} index={index} />
            ))}
          </div>
        </section>

        {/* Travel Inspiration Section */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold font-tajawal text-primary mb-4">
              {text.travelInspiration.title}
            </h2>
            <p className="text-gray-600 font-tajawal">
              {text.travelInspiration.subtitle}
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {text.travelInspiration.countries.map((country, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-xl hover:shadow-2xl transition-all border border-white/20 cursor-pointer"
                onClick={country.onClick}
              >
                <div className="relative h-48 overflow-hidden rounded-md mb-4">
                  <img
                    src={country.image}
                    alt={country.name}
                    className="w-full h-full object-cover object-center transform transition-transform hover:scale-105"
                  />
                </div>
                <h3 className="text-xl font-tajawal font-bold text-primary mb-2 text-center">
                  {country.name}
                </h3>
                <div className="flex justify-center">
                  <MapPin className="w-5 h-5 text-gray-600" />
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Index;
