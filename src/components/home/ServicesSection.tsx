
import { useContext } from "react";
import { motion } from "framer-motion";
import { LanguageContext } from "../../App";
import { ServiceCard } from "../ServiceCard";
import { Hotel, Ship, FileText, Car, Package } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const ServicesSection = ({ text }: { text: any }) => {
  const navigate = useNavigate();

  const handleServiceClick = (service: string) => {
    console.log('Clicked service:', service); // للتأكد من أن الوظيفة تعمل
    switch (service) {
      case 'special-requests':
        navigate('/special-requests');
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
      case 'packages':
        navigate('/special-requests');
        break;
      default:
        navigate('/contact');
    }
  };

  return (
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
            onClick={() => handleServiceClick('special-requests')}
          />
          <ServiceCard
            title={text.services.flight.title}
            description={text.services.flight.desc}
            icon={<Ship className="w-8 h-8 text-accent" />}
            onClick={() => handleServiceClick('flights')}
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
            onClick={() => handleServiceClick('packages')}
          />
        </div>
      </div>
    </section>
  );
};
