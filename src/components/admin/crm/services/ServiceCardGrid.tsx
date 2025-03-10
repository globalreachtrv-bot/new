
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Edit, Trash2, Eye, ImagePlus } from "lucide-react";
import { Service } from "@/hooks/useCRMData";

interface ServiceCardGridProps {
  services: Service[];
  isLoading: boolean;
  isEnglish: boolean;
}

export const ServiceCardGrid: React.FC<ServiceCardGridProps> = ({
  services,
  isLoading,
  isEnglish,
}) => {
  if (isLoading) {
    return (
      <div className="py-10 text-center text-gray-500 font-tajawal">
        {isEnglish ? "Loading services..." : "جاري تحميل الخدمات..."}
      </div>
    );
  }

  if (services.length === 0) {
    return (
      <div className="py-10 text-center text-gray-500 font-tajawal">
        {isEnglish 
          ? "No services found. Try adjusting your search or create a new service." 
          : "لم يتم العثور على خدمات. حاول تعديل البحث أو إنشاء خدمة جديدة."}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map((service, index) => (
        <Card key={index} className="overflow-hidden">
          <div className="relative h-40 bg-gray-200">
            {service.image_url ? (
              <img 
                src={service.image_url} 
                alt={isEnglish ? service.title_en : service.title_ar}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-100">
                <ImagePlus className="h-12 w-12 text-gray-400" />
              </div>
            )}
            <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
              <Button variant="secondary" size="sm" className="mr-2">
                <Eye className="h-4 w-4 mr-1" />
                {isEnglish ? "View" : "عرض"}
              </Button>
              <Button variant="secondary" size="sm">
                <ImagePlus className="h-4 w-4 mr-1" />
                {isEnglish ? "Upload" : "رفع"}
              </Button>
            </div>
          </div>
          
          <div className="p-4">
            <h3 className="font-bold text-lg mb-1 font-tajawal">
              {isEnglish ? service.title_en : service.title_ar}
            </h3>
            <p className="text-gray-600 text-sm line-clamp-2 mb-4 font-tajawal">
              {isEnglish ? service.description_en : service.description_ar}
            </p>
            
            <div className="flex items-center justify-between">
              <div className="font-medium text-primary font-tajawal">
                {service.price || (isEnglish ? "Price varies" : "السعر يختلف")}
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="h-8 px-2">
                  <Edit className="h-3.5 w-3.5" />
                </Button>
                <Button variant="outline" size="sm" className="h-8 px-2 text-red-500 hover:text-red-600">
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};
