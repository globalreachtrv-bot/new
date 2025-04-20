
import { useContext } from "react";
import { ServiceCard } from "../ServiceCard";
import { getServicesContent } from "@/data/content/servicesContent";
import { LanguageContext } from "../../App";
import { Plane, Car, Hotel, Scroll, Globe, Gift } from "lucide-react";

export const ServicesSection = ({ text }: { text: any }) => {
  const { isEnglish } = useContext(LanguageContext);
  const servicesContent = getServicesContent(isEnglish);

  // Remove the cruise trips service
  const services = [
    {
      title: servicesContent.hotel.title,
      description: servicesContent.hotel.desc,
      icon: <Gift className="w-8 h-8 text-primary" />,
      image: servicesContent.hotel.image
    },
    {
      title: servicesContent.featuredHotels.title,
      description: servicesContent.featuredHotels.desc,
      icon: <Hotel className="w-8 h-8 text-primary" />,
      image: servicesContent.featuredHotels.image
    },
    {
      title: servicesContent.visa.title,
      description: servicesContent.visa.desc,
      icon: <Scroll className="w-8 h-8 text-primary" />,
      image: servicesContent.visa.image
    },
    {
      title: servicesContent.car.title,
      description: servicesContent.car.desc,
      icon: <Car className="w-8 h-8 text-primary" />,
      image: servicesContent.car.image
    },
    {
      title: servicesContent.package.title,
      description: servicesContent.package.desc,
      icon: <Globe className="w-8 h-8 text-primary" />,
      image: servicesContent.package.image
    }
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-transparent via-black/30 to-transparent backdrop-blur-sm">
      <div className="container mx-auto">
        <div className="flex items-center justify-center gap-6 mb-12">
          <h2 className="text-4xl font-tajawal font-bold text-white text-center">
            {servicesContent.title}
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.description}
              icon={service.icon}
              image={service.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
