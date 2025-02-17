
import { Hotel, Ship, FileText, Car, Package } from "lucide-react";
import { ServiceCard } from "@/components/ServiceCard";

interface ServicesListProps {
  isEnglish: boolean;
  onServiceClick: (service: string) => void;
}

export const ServicesList = ({ isEnglish, onServiceClick }: ServicesListProps) => {
  return (
    <section className="py-24 px-4 bg-white/5 backdrop-blur-md">
      <div className="container mx-auto">
        <h2 className="text-4xl font-tajawal font-bold text-white text-center mb-16">
          {isEnglish ? "Our Services" : "خدماتنا"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <ServiceCard
            title={isEnglish ? "Hotel Booking" : "حجز الفنادق"}
            description={isEnglish ? "Choose from thousands of hotels worldwide" : "اختر من بين آلاف الفنادق حول العالم"}
            icon={<Hotel className="w-8 h-8 text-accent" />}
          />
          <ServiceCard
            title={isEnglish ? "Cruise Trips" : "رحلات كروز"}
            description={isEnglish ? "Enjoy luxury cruise experiences" : "استمتع برحلات بحرية فاخرة"}
            icon={<Ship className="w-8 h-8 text-accent" />}
          />
          <ServiceCard
            title={isEnglish ? "Visas" : "التأشيرات"}
            description={isEnglish ? "Easy visa application process" : "عملية تقديم تأشيرة سهلة"}
            icon={<FileText className="w-8 h-8 text-accent" />}
            onClick={() => onServiceClick('visas')}
          />
          <ServiceCard
            title={isEnglish ? "Car Rental" : "تأجير السيارات"}
            description={isEnglish ? "Rent your favorite car anywhere" : "استأجر سيارتك المفضلة في أي مكان"}
            icon={<Car className="w-8 h-8 text-accent" />}
            onClick={() => onServiceClick('cars')}
          />
          <ServiceCard
            title={isEnglish ? "Travel Packages" : "الباقات السياحية"}
            description={isEnglish ? "Complete travel packages" : "باقات سفر متكاملة"}
            icon={<Package className="w-8 h-8 text-accent" />}
          />
        </div>
      </div>
    </section>
  );
};
