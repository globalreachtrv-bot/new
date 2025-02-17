
import { ServiceCard } from "@/components/ServiceCard";
import { Hotel, Plane, Car, FileCheck, Package } from "lucide-react";
import { motion } from "framer-motion";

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
    asiaPackages?: {
      title: string;
    };
  };
}

export const ServicesSection = ({ text }: ServicesSectionProps) => {
  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2
      }
    }
  };

  return (
    <section className="py-20 px-4">
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="container mx-auto"
      >
        <h2 className="text-4xl font-tajawal font-bold text-primary text-center mb-12">
          {text.services.title}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
            icon={<FileCheck className="w-8 h-8 text-accent" />}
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

        {/* Asia Packages */}
        <h2 className="text-4xl font-tajawal font-bold text-primary text-center mt-20 mb-12">
          {text.asiaPackages?.title || "باقات آسيا"}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ServiceCard
            title="مالديفز"
            description="7 أيام في جزر المالديف الساحرة مع إقامة فاخرة في منتجع على الماء"
            icon={<Hotel className="w-8 h-8 text-accent" />}
            bgImage="/lovable-uploads/e9a084bc-abe2-4049-aaf8-ba5caaea2a73.png"
            price="12,000 ريال"
          />
          <ServiceCard
            title="بالي"
            description="10 أيام في جنة بالي مع إقامة في فيلا خاصة وجولات سياحية"
            icon={<Hotel className="w-8 h-8 text-accent" />}
            bgImage="/lovable-uploads/b2b8e129-6b12-4837-96fe-6e6c26323115.png"
            price="9,500 ريال"
          />
          <ServiceCard
            title="سنغافورة"
            description="5 أيام في المدينة العصرية مع إقامة فاخرة وتذاكر المعالم السياحية"
            icon={<Hotel className="w-8 h-8 text-accent" />}
            bgImage="/lovable-uploads/85409ac3-8fc8-4fa8-8075-3f854a85572c.png"
            price="7,800 ريال"
          />
        </div>
      </motion.div>
    </section>
  );
};
