
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, CalendarDays, Building2, Landmark } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ServiceCard } from "@/components/ServiceCard";
import { useContext } from "react";
import { LanguageContext } from "../App";

const Index = () => {
  const navigate = useNavigate();
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      hotels: {
        title: "Hotels",
        description: "Find the best hotels in your favorite destinations"
      },
      flights: {
        title: "Flights",
        description: "Book your flights to anywhere in the world"
      },
      cars: {
        title: "Cars",
        description: "Rent a car for your next adventure"
      },
      visas: {
        title: "Visas",
        description: "Get help with your visa applications"
      },
      offers: {
        header: "Special Offers",
        subheader: "Discover our amazing travel packages",
        cards: [
          {
            title: "London Joy",
            description: "7 Days of luxury in the heart of London",
            route: "/london-tour"
          },
          {
            title: "Paris Romance",
            description: "Magical 6-night stay near Champs-Élysées",
            route: "/paris-offer"
          },
          {
            title: "Maldives Paradise",
            description: "5 nights in overwater villas",
            route: "/maldives-offer"
          },
          {
            title: "Cairo & Pyramids",
            description: "Historical journey with luxury stays",
            route: "/cairo-hotels"
          }
        ]
      }
    },
    ar: {
      hotels: {
        title: "الفنادق",
        description: "اعثر على أفضل الفنادق في وجهاتك المفضلة"
      },
      flights: {
        title: "الطيران",
        description: "احجز رحلاتك إلى أي مكان في العالم"
      },
      cars: {
        title: "السيارات",
        description: "استأجر سيارة لمغامرتك القادمة"
      },
      visas: {
        title: "التأشيرات",
        description: "احصل على المساعدة في طلبات التأشيرة"
      },
      offers: {
        header: "عروض خاصة",
        subheader: "اكتشف باقات السفر المميزة",
        cards: [
          {
            title: "متعة لندن",
            description: "٧ أيام من الرفاهية في قلب لندن",
            route: "/london-tour"
          },
          {
            title: "رومانسية باريس",
            description: "إقامة ٦ ليالي سحرية قرب الشانزليزيه",
            route: "/paris-offer"
          },
          {
            title: "جنة المالديف",
            description: "٥ ليالي في فلل فوق الماء",
            route: "/maldives-offer"
          },
          {
            title: "القاهرة والأهرامات",
            description: "رحلة تاريخية مع إقامات فاخرة",
            route: "/cairo-hotels"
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
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        {/* Services Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          <ServiceCard
            title={text.hotels.title}
            description={text.hotels.description}
            icon={<Building2 className="w-8 h-8 text-accent" />}
            onClick={() => navigate('/hotels')}
          />
          <ServiceCard
            title={text.flights.title}
            description={text.flights.description}
            icon={<Landmark className="w-8 h-8 text-accent" />}
            onClick={() => navigate('/flights')}
          />
          <ServiceCard
            title={text.cars.title}
            description={text.cars.description}
            icon={<MapPin className="w-8 h-8 text-accent" />}
            onClick={() => navigate('/cars')}
          />
          <ServiceCard
            title={text.visas.title}
            description={text.visas.description}
            icon={<CalendarDays className="w-8 h-8 text-accent" />}
            onClick={() => navigate('/visas')}
          />
        </motion.div>

        {/* Offers Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-primary mb-4 font-tajawal">
            {text.offers.header}
          </h2>
          <p className="text-xl text-gray-600 font-tajawal">
            {text.offers.subheader}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {text.offers.cards.map((offer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative group cursor-pointer"
              onClick={() => navigate(offer.route)}
            >
              <div className="relative h-[200px] md:h-[250px] rounded-lg overflow-hidden">
                <img
                  src={`/lovable-uploads/${index === 0 ? '3cd0947e-9599-49e4-9bce-d062801a006b.png' : 
                    index === 1 ? '58db8709-d912-49fe-8322-b98bf5e20d6a.png' : 
                    index === 2 ? 'bf2bd9be-44d7-4a86-81a5-14be3ea526b6.png' : 
                    'e67d772c-6261-43b4-aaf8-ba5caaea2a73.png'}`}
                  alt={offer.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <h3 className="text-xl font-bold mb-1 font-tajawal">{offer.title}</h3>
                <p className="text-sm font-tajawal">{offer.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Index;
