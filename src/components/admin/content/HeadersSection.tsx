
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { WebsiteHeaders } from "./components/WebsiteHeaders";
import { ServicesContent } from "./components/ServicesContent";
import { HeadersData, ServicesData, ServiceData } from "./types/headers";
import { HeadersSectionProps } from "./types";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Save } from "lucide-react";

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

  const [editingHeader, setEditingHeader] = useState<{
    section: keyof HeadersData;
    field: keyof ServiceData;
    value: string;
  } | null>(null);

  const [editingService, setEditingService] = useState<{
    service: keyof ServicesData;
    field: keyof ServiceData;
    value: string;
  } | null>(null);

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
    toast.success(isEnglish ? "Content updated successfully" : "تم تحديث المحتوى بنجاح", {
      description: isEnglish ? "All changes have been saved" : "تم حفظ جميع التغييرات",
    });
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold font-tajawal">
            {isEnglish ? "Website Headers" : "عناوين الموقع"}
          </h2>
          <Button onClick={handleUpdate} size="lg" className="font-tajawal">
            <Save className="w-4 h-4 ml-2" />
            {isEnglish ? "Update Changes" : "تحديث التغييرات"}
          </Button>
        </div>

        {Object.entries(headers).map(([section, content]) => (
          <div key={section} className="border rounded-lg p-4">
            <h3 className="font-bold mb-4 font-tajawal">
              {isEnglish ? content.titleEn : content.titleAr}
            </h3>
            <div className="grid gap-4">
              {Object.entries(content).map(([field, value]) => (
                <Dialog key={field}>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full text-right"
                      onClick={() => setEditingHeader({
                        section: section as keyof HeadersData,
                        field: field as keyof ServiceData,
                        value
                      })}
                    >
                      {value}
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle className="font-tajawal">
                        {isEnglish ? "Edit Field" : "تعديل الحقل"}
                      </DialogTitle>
                      <DialogDescription className="font-tajawal">
                        {isEnglish 
                          ? "Make changes to the field value below." 
                          : "قم بإجراء التغييرات على قيمة الحقل أدناه."}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label className="font-tajawal">
                          {isEnglish ? "Value" : "القيمة"}
                        </Label>
                        <Input
                          value={editingHeader?.value || ""}
                          onChange={(e) => {
                            if (editingHeader) {
                              handleHeaderChange(
                                editingHeader.section,
                                editingHeader.field,
                                e.target.value
                              );
                            }
                          }}
                        />
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              ))}
            </div>
          </div>
        ))}

        {Object.entries(services).map(([service, content]) => (
          <div key={service} className="border rounded-lg p-4">
            <h3 className="font-bold mb-4 font-tajawal">
              {isEnglish ? content.titleEn : content.titleAr}
            </h3>
            <div className="grid gap-4">
              {Object.entries(content).map(([field, value]) => (
                <Dialog key={field}>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full text-right"
                      onClick={() => setEditingService({
                        service: service as keyof ServicesData,
                        field: field as keyof ServiceData,
                        value
                      })}
                    >
                      {value}
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle className="font-tajawal">
                        {isEnglish ? "Edit Field" : "تعديل الحقل"}
                      </DialogTitle>
                      <DialogDescription className="font-tajawal">
                        {isEnglish 
                          ? "Make changes to the field value below." 
                          : "قم بإجراء التغييرات على قيمة الحقل أدناه."}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label className="font-tajawal">
                          {isEnglish ? "Value" : "القيمة"}
                        </Label>
                        <Input
                          value={editingService?.value || ""}
                          onChange={(e) => {
                            if (editingService) {
                              handleServiceChange(
                                editingService.service,
                                editingService.field,
                                e.target.value
                              );
                            }
                          }}
                        />
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
