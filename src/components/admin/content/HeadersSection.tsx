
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

interface HeadersData {
  packages: {
    titleEn: string;
    titleAr: string;
    link: string;
  };
  cruise: {
    titleEn: string;
    titleAr: string;
    link: string;
  };
  visas: {
    titleEn: string;
    titleAr: string;
    link: string;
  };
  cars: {
    titleEn: string;
    titleAr: string;
    link: string;
  };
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

  useEffect(() => {
    localStorage.setItem('sectionHeaders', JSON.stringify(headers));
  }, [headers]);

  const handleHeaderChange = (
    section: keyof HeadersData,
    field: 'titleEn' | 'titleAr' | 'link',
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

  const handleUpdate = () => {
    localStorage.setItem('sectionHeaders', JSON.stringify(headers));
    toast.success("تم تحديث العناوين بنجاح", {
      description: "تم حفظ جميع التغييرات",
    });
  };

  return (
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
      <CardFooter className="flex justify-end">
        <Button 
          onClick={handleUpdate}
          className="bg-primary hover:bg-primary/90"
        >
          <RotateCw className="w-4 h-4 ml-2" />
          تحديث العناوين
        </Button>
      </CardFooter>
    </Card>
  );
};
