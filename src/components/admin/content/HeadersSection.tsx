import { useState, useEffect } from "react";
import { toast } from "sonner";
import { WebsiteHeaders } from "./components/WebsiteHeaders";
import { ServicesContent } from "./components/ServicesContent";
import { HeadersData, ServicesData, ServiceData } from "./types/headers";
import { HeadersSectionProps } from "./types";

export const HeadersSection: React.FC<HeadersSectionProps> = ({ isEnglish }) => {
  const [headers, setHeaders] = useState<HeadersData>(() => {
    const savedHeaders = localStorage.getItem('sectionHeaders');
    if (savedHeaders) {
      return JSON.parse(savedHeaders);
    }
    return {
      packages: {
        titleEn: "Our Packages",
        titleAr: "باقاتنا",
        link: "/packages"
      },
      cruise: {
        titleEn: "Cruise Packages",
        titleAr: "باقات الرحلات البحرية",
        link: "/cruise"
      },
      visas: {
        titleEn: "Visa Services",
        titleAr: "خدمات التأشيرات",
        link: "/visas"
      },
      cars: {
        titleEn: "Car Rental",
        titleAr: "تأجير السيارات",
        link: "/cars"
      },
    };
  });

  const [services, setServices] = useState<ServicesData>(() => {
    const savedServices = localStorage.getItem('servicesContent');
    if (savedServices) {
      return JSON.parse(savedServices);
    }
    return {
      specialRequests: {
        titleEn: "Special Requests",
        titleAr: "طلبات خاصة",
        link: "/special-requests"
      },
      cruiseTrips: {
        titleEn: "Cruise Trips",
        titleAr: "رحلات كروز",
        link: "/cruise"
      },
      visaServices: {
        titleEn: "Visa Services",
        titleAr: "التأشيرات",
        link: "/visas"
      },
      carRental: {
        titleEn: "Car Rental",
        titleAr: "تأجير السيارات",
        link: "/cars"
      },
      tourPackages: {
        titleEn: "Tourist Packages",
        titleAr: "الباقات السياحية",
        link: "/packages"
      }
    };
  });

  useEffect(() => {
    localStorage.setItem('sectionHeaders', JSON.stringify(headers));
  }, [headers]);

  useEffect(() => {
    localStorage.setItem('servicesContent', JSON.stringify(services));
  }, [services]);

  const handleHeaderChange = (
    section: keyof HeadersData,
    field: keyof ServiceData,
    value: string
  ) => {
    setHeaders(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const handleServiceChange = (
    service: keyof ServicesData,
    field: keyof ServiceData,
    value: string
  ) => {
    setServices(prev => ({
      ...prev,
      [service]: {
        ...prev[service],
        [field]: value,
      },
    }));
  };

  const handleUpdate = () => {
    localStorage.setItem('sectionHeaders', JSON.stringify(headers));
    localStorage.setItem('servicesContent', JSON.stringify(services));
    toast.success("تم تحديث المحتوى بنجاح", {
      description: "تم حفظ جميع التغييرات",
    });
  };

  return (
    <div className="space-y-8">
      <WebsiteHeaders 
        headers={headers} 
        onHeaderChange={handleHeaderChange} 
      />
      <ServicesContent 
        services={services}
        onServiceChange={handleServiceChange}
        onUpdate={handleUpdate}
      />
    </div>
  );
};
