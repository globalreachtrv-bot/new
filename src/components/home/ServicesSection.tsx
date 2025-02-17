
import { Hotel, Ship, FileText, Car, Package } from "lucide-react";
import { ServiceCard } from "@/components/ServiceCard";

interface ServicesSectionProps {
  title: string;
  services: {
    hotel: { title: string; desc: string };
    flight: { title: string; desc: string };
    visa: { title: string; desc: string };
    car: { title: string; desc: string };
    package: { title: string; desc: string };
  };
  onServiceClick: (service: string) => void;
}

export const ServicesSection = ({ title, services, onServiceClick }: ServicesSectionProps) => {
  return (
    <section className="py-24 px-4 bg-white/5 backdrop-blur-md">
      <div className="container mx-auto">
        <h2 className="text-4xl font-tajawal font-bold text-white text-center mb-16">
          {title}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <ServiceCard
            title={services.hotel.title}
            description={services.hotel.desc}
            icon={<Hotel className="w-8 h-8 text-accent" />}
            onClick={() => onServiceClick('hotels')}
          />
          <ServiceCard
            title={services.flight.title}
            description={services.flight.desc}
            icon={<Ship className="w-8 h-8 text-accent" />}
            onClick={() => onServiceClick('flights')}
          />
          <ServiceCard
            title={services.visa.title}
            description={services.visa.desc}
            icon={<FileText className="w-8 h-8 text-accent" />}
            onClick={() => onServiceClick('visas')}
          />
          <ServiceCard
            title={services.car.title}
            description={services.car.desc}
            icon={<Car className="w-8 h-8 text-accent" />}
            onClick={() => onServiceClick('cars')}
          />
          <ServiceCard
            title={services.package.title}
            description={services.package.desc}
            icon={<Package className="w-8 h-8 text-accent" />}
            onClick={() => onServiceClick('hotels')}
          />
        </div>
      </div>
    </section>
  );
};
