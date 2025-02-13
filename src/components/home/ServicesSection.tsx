
import { ServiceCard } from "@/components/ServiceCard";
import { Hotel, Plane, FileText, Car, Package } from "lucide-react";

interface ServicesSectionProps {
  text: {
    services: {
      title: string;
      hotel: {
        title: string;
        desc: string;
      };
      flight: {
        title: string;
        desc: string;
      };
      visa: {
        title: string;
        desc: string;
      };
      car: {
        title: string;
        desc: string;
      };
      package: {
        title: string;
        desc: string;
      };
    };
  };
}

export const ServicesSection = ({ text }: ServicesSectionProps) => {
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
          />
          <ServiceCard
            title={text.services.flight.title}
            description={text.services.flight.desc}
            icon={<Plane className="w-8 h-8 text-accent" />}
          />
          <ServiceCard
            title={text.services.visa.title}
            description={text.services.visa.desc}
            icon={<FileText className="w-8 h-8 text-accent" />}
          />
          <ServiceCard
            title={text.services.car.title}
            description={text.services.car.desc}
            icon={<Car className="w-8 h-8 text-accent" />}
          />
          <ServiceCard
            title={text.services.package.title}
            description={text.services.package.desc}
            icon={<Package className="w-8 h-8 text-accent" />}
          />
        </div>
      </div>
    </section>
  );
};
