
import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface HeadersData {
  packages: {
    titleEn: string;
    titleAr: string;
  };
  cruise: {
    titleEn: string;
    titleAr: string;
  };
  visas: {
    titleEn: string;
    titleAr: string;
  };
  cars: {
    titleEn: string;
    titleAr: string;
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
      },
      cruise: {
        titleEn: "Cruise Packages",
        titleAr: "باقات الرحلات البحرية",
      },
      visas: {
        titleEn: "Visa Services",
        titleAr: "خدمات التأشيرات",
      },
      cars: {
        titleEn: "Car Rental",
        titleAr: "تأجير السيارات",
      },
    };
  });

  useEffect(() => {
    localStorage.setItem('sectionHeaders', JSON.stringify(headers));
  }, [headers]);

  const handleHeaderChange = (
    section: keyof HeadersData,
    language: 'titleEn' | 'titleAr',
    value: string
  ) => {
    setHeaders(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [language]: value,
      },
    }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold font-tajawal">Section Headers</CardTitle>
        <CardDescription>Edit the headers for different sections of the website</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Packages Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
        </div>

        {/* Cruise Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
        </div>

        {/* Visas Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
        </div>

        {/* Cars Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
        </div>
      </CardContent>
    </Card>
  );
};
