
import { useContext, useState } from "react";
import { LanguageContext } from "@/App";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Search, Filter, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ServiceCardGrid } from "./ServiceCardGrid";
import { useServiceItems } from "@/hooks/useCRMData";

export const ServicesOverview = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const { services, isLoading } = useServiceItems();

  // Filter services based on search term and active tab
  const filteredServices = services
    ? services.filter(service => {
        const matchesSearch = 
          service.title_en.toLowerCase().includes(searchTerm.toLowerCase()) ||
          service.title_ar.toLowerCase().includes(searchTerm.toLowerCase()) ||
          service.description_en.toLowerCase().includes(searchTerm.toLowerCase()) ||
          service.description_ar.toLowerCase().includes(searchTerm.toLowerCase());
        
        if (activeTab === "all") return matchesSearch;
        return matchesSearch && service.form_type === activeTab;
      })
    : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold font-tajawal">
          {isEnglish ? "Service Editor" : "محرر الخدمات"}
        </h2>
        
        <div className="flex gap-3">
          <div className="relative w-full sm:w-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              type="text"
              placeholder={isEnglish ? "Search services..." : "البحث عن الخدمات..."}
              className="pl-10 font-tajawal"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <Button variant="outline" className="font-tajawal gap-2">
            <Filter className="h-4 w-4" />
            {isEnglish ? "Filter" : "تصفية"}
          </Button>
          
          <Button className="font-tajawal gap-2">
            <Plus className="h-4 w-4" />
            {isEnglish ? "New Service" : "خدمة جديدة"}
          </Button>
        </div>
      </div>
      
      <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="w-full lg:w-auto font-tajawal">
          <TabsTrigger value="all">
            {isEnglish ? "All Services" : "جميع الخدمات"}
          </TabsTrigger>
          <TabsTrigger value="hotels">
            {isEnglish ? "Hotels" : "الفنادق"}
          </TabsTrigger>
          <TabsTrigger value="flights">
            {isEnglish ? "Flights" : "الرحلات الجوية"}
          </TabsTrigger>
          <TabsTrigger value="visa">
            {isEnglish ? "Visas" : "التأشيرات"}
          </TabsTrigger>
          <TabsTrigger value="cars">
            {isEnglish ? "Cars" : "السيارات"}
          </TabsTrigger>
          <TabsTrigger value="packages">
            {isEnglish ? "Packages" : "الباقات"}
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value={activeTab} className="mt-6">
          <Card className="p-6">
            <ServiceCardGrid 
              services={filteredServices}
              isLoading={isLoading}
              isEnglish={isEnglish}
            />
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
