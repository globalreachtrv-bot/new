
import { useContext, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { LanguageContext } from "../../App";
import { ServiceCard } from "../ServiceCard";
import { Hotel, Ship, FileText, Car, Package } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

interface Service {
  id: string;
  title_en: string;
  title_ar: string;
  description_en: string;
  description_ar: string;
  price: string;
  image_url: string | null;
  form_type: string;
}

export const ServicesSection = ({ text }: { text: any }) => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const { data, error } = await supabase
          .from("services")
          .select("*")
          .order("created_at", { ascending: true });
        
        if (error) {
          console.error("Error fetching services:", error);
          return;
        }
        
        setServices(data as Service[] || []);
      } catch (err) {
        console.error("Error fetching services:", err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchServices();
  }, []);

  const handleServiceClick = (service: Service) => {
    console.log('Clicked service:', service);
    switch (service.form_type) {
      case 'special-requests':
        navigate('/special-requests');
        break;
      case 'cruise':
        navigate('/barcelona-cruise');
        break;
      case 'visa':
        navigate('/visas');
        break;
      case 'car':
        navigate('/cars');
        break;
      case 'package':
        navigate('/indonesia-packages');
        break;
      default:
        navigate('/contact');
    }
  };

  // Get icon based on form type
  const getServiceIcon = (formType: string) => {
    switch (formType) {
      case 'special-requests':
        return <Hotel className="w-8 h-8 text-accent" />;
      case 'cruise':
        return <Ship className="w-8 h-8 text-accent" />;
      case 'visa':
        return <FileText className="w-8 h-8 text-accent" />;
      case 'car':
        return <Car className="w-8 h-8 text-accent" />;
      case 'package':
        return <Package className="w-8 h-8 text-accent" />;
      default:
        return <Hotel className="w-8 h-8 text-accent" />;
    }
  };

  // If no services are loaded yet, show the default ones
  const displayServices = services.length > 0 ? services : [
    { 
      id: '1',
      title_en: 'Special Requests', 
      title_ar: 'طلبات خاصة',
      description_en: text.services.hotel.desc,
      description_ar: text.services.hotel.desc,
      price: '',
      image_url: '',
      form_type: 'special-requests'
    },
    {
      id: '2',
      title_en: 'Cruise Trips', 
      title_ar: 'رحلات كروز',
      description_en: text.services.flight.desc,
      description_ar: text.services.flight.desc,
      price: '',
      image_url: '',
      form_type: 'cruise'
    },
    {
      id: '3',
      title_en: 'Visas', 
      title_ar: 'التأشيرات',
      description_en: text.services.visa.desc,
      description_ar: text.services.visa.desc,
      price: '',
      image_url: '',
      form_type: 'visa'
    },
    {
      id: '4',
      title_en: 'Car Rental', 
      title_ar: 'تأجير السيارات',
      description_en: text.services.car.desc,
      description_ar: text.services.car.desc,
      price: '',
      image_url: '',
      form_type: 'car'
    },
    {
      id: '5',
      title_en: 'Travel Packages', 
      title_ar: 'الباقات السياحية',
      description_en: text.services.package.desc,
      description_ar: text.services.package.desc,
      price: '',
      image_url: '',
      form_type: 'package'
    }
  ];

  return (
    <section className="py-24 px-4 bg-white/5 backdrop-blur-md">
      <div className="container mx-auto">
        <h2 className="text-4xl font-tajawal font-bold text-white text-center mb-16">
          {text.services.title}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {displayServices.map((service) => (
            <ServiceCard
              key={service.id}
              title={isEnglish ? service.title_en : service.title_ar}
              description={isEnglish ? service.description_en : service.description_ar}
              icon={getServiceIcon(service.form_type)}
              price={service.price}
              imageUrl={service.image_url || ''}
              onClick={() => handleServiceClick(service)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
