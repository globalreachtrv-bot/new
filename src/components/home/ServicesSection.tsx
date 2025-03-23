
import { useContext } from "react";
import { motion } from "framer-motion";
import { LanguageContext } from "../../App";
import { ServiceCard } from "../ServiceCard";
import { Hotel, Ship, FileText, Car, Package, Building } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const ServicesSection = ({ text }: { text: any }) => {
  const navigate = useNavigate();

  const handleServiceClick = (service: string) => {
    console.log('Clicked service:', service);
    switch (service) {
      case 'special-requests':
        navigate('/special-requests');
        break;
      case 'featured-hotels':
        // Open in a new tab
        window.open('/cairo-hotels', '_blank');
        break;
      case 'cruises':
        navigate('/barcelona-cruise');
        break;
      case 'visas':
        navigate('/visas');
        break;
      case 'cars':
        navigate('/cars');
        break;
      case 'packages':
        navigate('/indonesia-packages');
        break;
      default:
        navigate('/contact');
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-black/40 to-black/20 backdrop-blur-sm">
      <div className="container mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-tajawal font-bold text-white text-center mb-6"
        >
          {text.services.title}
        </motion.h2>
        
        <motion.div 
          className="w-24 h-1 bg-gradient-to-r from-[#33C3F0] to-white mx-auto mb-16 rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: 96 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10"
        >
          {/* Reordered: Package (Travel Packages) first from right */}
          <motion.div variants={itemVariants}>
            <ServiceCard
              title={text.services.package.title}
              description={text.services.package.desc}
              icon={<Package className="w-8 h-8 text-[#33C3F0]" />}
              onClick={() => handleServiceClick('packages')}
              image={text.services.package.image}
            />
          </motion.div>
          
          {/* Reordered: Visa (Visas) second from right */}
          <motion.div variants={itemVariants}>
            <ServiceCard
              title={text.services.visa.title}
              description={text.services.visa.desc}
              icon={<FileText className="w-8 h-8 text-[#33C3F0]" />}
              onClick={() => handleServiceClick('visas')}
              image={text.services.visa.image}
            />
          </motion.div>
          
          {/* Car rental remains in middle */}
          <motion.div variants={itemVariants}>
            <ServiceCard
              title={text.services.car.title}
              description={text.services.car.desc}
              icon={<Car className="w-8 h-8 text-[#33C3F0]" />}
              onClick={() => handleServiceClick('cars')}
              image={text.services.car.image}
            />
          </motion.div>
          
          {/* Flight (Cruise) moved to 4th position */}
          <motion.div variants={itemVariants}>
            <ServiceCard
              title={text.services.flight.title}
              description={text.services.flight.desc}
              icon={<Ship className="w-8 h-8 text-[#33C3F0]" />}
              onClick={() => handleServiceClick('cruises')}
              image={text.services.flight.image}
            />
          </motion.div>
          
          {/* Featured Hotels new service card */}
          <motion.div variants={itemVariants}>
            <ServiceCard
              title={text.services.featuredHotels.title}
              description={text.services.featuredHotels.desc}
              icon={<Building className="w-8 h-8 text-[#33C3F0]" />}
              onClick={() => handleServiceClick('featured-hotels')}
              image={text.services.featuredHotels.image}
            />
          </motion.div>
          
          {/* Hotel (Special Requests) moved to 6th position */}
          <motion.div variants={itemVariants}>
            <ServiceCard
              title={text.services.hotel.title}
              description={text.services.hotel.desc}
              icon={<Hotel className="w-8 h-8 text-[#33C3F0]" />}
              onClick={() => handleServiceClick('special-requests')}
              image={text.services.hotel.image}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
