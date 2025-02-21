import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { RotateCw } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";

interface ServiceData {
  titleEn: string;
  titleAr: string;
  link: string;
}

interface HeadersData {
  packages: ServiceData;
  cruise: ServiceData;
  visas: ServiceData;
  cars: ServiceData;
}

interface ServicesData {
  specialRequests: ServiceData;
  cruiseTrips: ServiceData;
  visaServices: ServiceData;
  carRental: ServiceData;
  tourPackages: ServiceData;
}

export const HeadersSection = () => {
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
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold font-tajawal">Section Headers</CardTitle>
          <CardDescription>Edit the headers and links for different sections of the website</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Packages Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="packages-en">Packages Header (English)</Label>
              <Input
                id="packages-en"
                value={headers.packages.titleEn}
                onChange={(e) => handleHeaderChange('packages', 'titleEn', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="packages-ar">Packages Header (Arabic)</Label>
              <Input
                id="packages-ar"
                value={headers.packages.titleAr}
                onChange={(e) => handleHeaderChange('packages', 'titleAr', e.target.value)}
                className="text-right"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="packages-link">Packages Link</Label>
              <Input
                id="packages-link"
                value={headers.packages.link}
                onChange={(e) => handleHeaderChange('packages', 'link', e.target.value)}
                placeholder="/packages"
              />
            </div>
          </div>

          {/* Cruise Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="cruise-en">Cruise Header (English)</Label>
              <Input
                id="cruise-en"
                value={headers.cruise.titleEn}
                onChange={(e) => handleHeaderChange('cruise', 'titleEn', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cruise-ar">Cruise Header (Arabic)</Label>
              <Input
                id="cruise-ar"
                value={headers.cruise.titleAr}
                onChange={(e) => handleHeaderChange('cruise', 'titleAr', e.target.value)}
                className="text-right"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cruise-link">Cruise Link</Label>
              <Input
                id="cruise-link"
                value={headers.cruise.link}
                onChange={(e) => handleHeaderChange('cruise', 'link', e.target.value)}
                placeholder="/cruise"
              />
            </div>
          </div>

          {/* Visas Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="visas-en">Visas Header (English)</Label>
              <Input
                id="visas-en"
                value={headers.visas.titleEn}
                onChange={(e) => handleHeaderChange('visas', 'titleEn', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="visas-ar">Visas Header (Arabic)</Label>
              <Input
                id="visas-ar"
                value={headers.visas.titleAr}
                onChange={(e) => handleHeaderChange('visas', 'titleAr', e.target.value)}
                className="text-right"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="visas-link">Visas Link</Label>
              <Input
                id="visas-link"
                value={headers.visas.link}
                onChange={(e) => handleHeaderChange('visas', 'link', e.target.value)}
                placeholder="/visas"
              />
            </div>
          </div>

          {/* Cars Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="cars-en">Cars Header (English)</Label>
              <Input
                id="cars-en"
                value={headers.cars.titleEn}
                onChange={(e) => handleHeaderChange('cars', 'titleEn', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cars-ar">Cars Header (Arabic)</Label>
              <Input
                id="cars-ar"
                value={headers.cars.titleAr}
                onChange={(e) => handleHeaderChange('cars', 'titleAr', e.target.value)}
                className="text-right"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cars-link">Cars Link</Label>
              <Input
                id="cars-link"
                value={headers.cars.link}
                onChange={(e) => handleHeaderChange('cars', 'link', e.target.value)}
                placeholder="/cars"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold font-tajawal">Our Services Section</CardTitle>
          <CardDescription>Edit the services content displayed on the home page</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Special Requests */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="special-requests-en">Special Requests (English)</Label>
              <Input
                id="special-requests-en"
                value={services.specialRequests.titleEn}
                onChange={(e) => handleServiceChange('specialRequests', 'titleEn', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="special-requests-ar">Special Requests (Arabic)</Label>
              <Input
                id="special-requests-ar"
                value={services.specialRequests.titleAr}
                onChange={(e) => handleServiceChange('specialRequests', 'titleAr', e.target.value)}
                className="text-right"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="special-requests-link">Link</Label>
              <Input
                id="special-requests-link"
                value={services.specialRequests.link}
                onChange={(e) => handleServiceChange('specialRequests', 'link', e.target.value)}
                placeholder="/special-requests"
              />
            </div>
          </div>

          {/* Cruise Trips */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="cruise-trips-en">Cruise Trips (English)</Label>
              <Input
                id="cruise-trips-en"
                value={services.cruiseTrips.titleEn}
                onChange={(e) => handleServiceChange('cruiseTrips', 'titleEn', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cruise-trips-ar">Cruise Trips (Arabic)</Label>
              <Input
                id="cruise-trips-ar"
                value={services.cruiseTrips.titleAr}
                onChange={(e) => handleServiceChange('cruiseTrips', 'titleAr', e.target.value)}
                className="text-right"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cruise-trips-link">Link</Label>
              <Input
                id="cruise-trips-link"
                value={services.cruiseTrips.link}
                onChange={(e) => handleServiceChange('cruiseTrips', 'link', e.target.value)}
                placeholder="/cruise"
              />
            </div>
          </div>

          {/* Visa Services */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="visa-services-en">Visa Services (English)</Label>
              <Input
                id="visa-services-en"
                value={services.visaServices.titleEn}
                onChange={(e) => handleServiceChange('visaServices', 'titleEn', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="visa-services-ar">Visa Services (Arabic)</Label>
              <Input
                id="visa-services-ar"
                value={services.visaServices.titleAr}
                onChange={(e) => handleServiceChange('visaServices', 'titleAr', e.target.value)}
                className="text-right"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="visa-services-link">Link</Label>
              <Input
                id="visa-services-link"
                value={services.visaServices.link}
                onChange={(e) => handleServiceChange('visaServices', 'link', e.target.value)}
                placeholder="/visas"
              />
            </div>
          </div>

          {/* Car Rental */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="car-rental-en">Car Rental (English)</Label>
              <Input
                id="car-rental-en"
                value={services.carRental.titleEn}
                onChange={(e) => handleServiceChange('carRental', 'titleEn', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="car-rental-ar">Car Rental (Arabic)</Label>
              <Input
                id="car-rental-ar"
                value={services.carRental.titleAr}
                onChange={(e) => handleServiceChange('carRental', 'titleAr', e.target.value)}
                className="text-right"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="car-rental-link">Link</Label>
              <Input
                id="car-rental-link"
                value={services.carRental.link}
                onChange={(e) => handleServiceChange('carRental', 'link', e.target.value)}
                placeholder="/cars"
              />
            </div>
          </div>

          {/* Tourist Packages */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="tour-packages-en">Tourist Packages (English)</Label>
              <Input
                id="tour-packages-en"
                value={services.tourPackages.titleEn}
                onChange={(e) => handleServiceChange('tourPackages', 'titleEn', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tour-packages-ar">Tourist Packages (Arabic)</Label>
              <Input
                id="tour-packages-ar"
                value={services.tourPackages.titleAr}
                onChange={(e) => handleServiceChange('tourPackages', 'titleAr', e.target.value)}
                className="text-right"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tour-packages-link">Link</Label>
              <Input
                id="tour-packages-link"
                value={services.tourPackages.link}
                onChange={(e) => handleServiceChange('tourPackages', 'link', e.target.value)}
                placeholder="/packages"
              />
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button 
            onClick={handleUpdate}
            className="bg-primary hover:bg-primary/90"
          >
            <RotateCw className="w-4 h-4 ml-2" />
            Update
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};
