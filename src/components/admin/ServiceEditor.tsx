
import { useContext, useState } from "react";
import { LanguageContext } from "@/App";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { 
  PenLine, 
  DollarSign, 
  Image, 
  Layout, 
  ToggleLeft, 
  Palette, 
  Plus,
  Save,
  Trash2
} from "lucide-react";
import { ServiceCard } from "../ServiceCard";
import { ServiceItemEditor } from "./content/ServiceItemEditor";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { useToast } from "../ui/use-toast";
import { supabase } from "@/integrations/supabase/client";

// Define the ServiceItem type
interface ServiceItemType {
  id: string;
  title: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  price: string;
  image_url: string | null;
  enabled: boolean;
}

export const ServiceEditor = () => {
  const { isEnglish } = useContext(LanguageContext);
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("content");
  const [services, setServices] = useState<ServiceItemType[]>([
    {
      id: "1",
      title: {
        en: "Special Requests",
        ar: "طلبات خاصة"
      },
      description: {
        en: "Marbella Villas - Resorts - Country Houses - Cottages",
        ar: "فلل ماربيا - منتجعات - بيوت ريفيه - كوخ"
      },
      price: "$100",
      image_url: null,
      enabled: true
    },
    {
      id: "2",
      title: {
        en: "Cruise Trips",
        ar: "رحلات كروز"
      },
      description: {
        en: "Enjoy a luxury cruise between worlds of beauty and luxury",
        ar: "استمتع برحلة بحرية فاخرة بين عوالم الجمال والرفاهية"
      },
      price: "$500",
      image_url: null,
      enabled: true
    }
  ]);
  
  const [selectedService, setSelectedService] = useState<ServiceItemType | null>(null);
  const [colors, setColors] = useState({
    cardBg: "#ffffff",
    titleColor: "#2C3E50",
    descColor: "#555555",
    priceColor: "#3498DB",
    buttonBg: "#3498DB",
    buttonText: "#ffffff"
  });

  const [layout, setLayout] = useState({
    columns: "3",
    spacing: "medium",
    showPrice: true,
    showButton: true
  });

  const handleServiceSelect = (service: ServiceItemType) => {
    setSelectedService(service);
  };

  const handleServiceUpdate = (updatedService: ServiceItemType) => {
    setServices(services.map(s => s.id === updatedService.id ? updatedService : s));
    
    toast({
      title: isEnglish ? "Service Updated" : "تم تحديث الخدمة",
      description: isEnglish 
        ? "The service has been updated successfully" 
        : "تم تحديث الخدمة بنجاح",
      duration: 3000
    });
  };

  const handleAddService = () => {
    const newService: ServiceItemType = {
      id: `${Date.now()}`,
      title: {
        en: "New Service",
        ar: "خدمة جديدة"
      },
      description: {
        en: "Service description",
        ar: "وصف الخدمة"
      },
      price: "$0",
      image_url: null,
      enabled: true
    };
    
    setServices([...services, newService]);
    setSelectedService(newService);
  };

  const handleDeleteService = (id: string) => {
    setServices(services.filter(s => s.id !== id));
    
    if (selectedService && selectedService.id === id) {
      setSelectedService(null);
    }
    
    toast({
      title: isEnglish ? "Service Deleted" : "تم حذف الخدمة",
      description: isEnglish 
        ? "The service has been deleted successfully" 
        : "تم حذف الخدمة بنجاح",
      duration: 3000
    });
  };

  const handleSaveAllChanges = async () => {
    // Here we would normally save to the database
    // For now just show a success toast
    
    toast({
      title: isEnglish ? "Changes Saved" : "تم حفظ التغييرات",
      description: isEnglish 
        ? "All changes have been saved successfully" 
        : "تم حفظ جميع التغييرات بنجاح",
      duration: 3000
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Left panel - Service list */}
      <div className="md:col-span-1">
        <Card className="h-full">
          <CardContent className="p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold font-tajawal">
                {isEnglish ? "Services" : "الخدمات"}
              </h3>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleAddService}
                className="font-tajawal"
              >
                <Plus className="h-4 w-4 mr-1" />
                {isEnglish ? "Add" : "إضافة"}
              </Button>
            </div>
            
            <div className="space-y-2 max-h-[600px] overflow-y-auto">
              {services.map(service => (
                <div 
                  key={service.id}
                  className={`p-3 border rounded-md cursor-pointer transition-colors ${
                    selectedService?.id === service.id 
                      ? 'bg-accent border-primary' 
                      : 'hover:bg-accent/50'
                  }`}
                  onClick={() => handleServiceSelect(service)}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-medium line-clamp-1 font-tajawal">
                        {isEnglish ? service.title.en : service.title.ar}
                      </h4>
                      <p className="text-sm text-muted-foreground line-clamp-1 font-tajawal">
                        {service.price}
                      </p>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="h-6 w-6 p-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteService(service.id);
                      }}
                    >
                      <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            
            <Button 
              className="w-full mt-4 font-tajawal"
              onClick={handleSaveAllChanges}
            >
              <Save className="h-4 w-4 mr-2" />
              {isEnglish ? "Save All Changes" : "حفظ جميع التغييرات"}
            </Button>
          </CardContent>
        </Card>
      </div>
      
      {/* Right panel - Editor */}
      <div className="md:col-span-2">
        {selectedService ? (
          <Card>
            <CardContent className="p-4">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="mb-4 font-tajawal">
                  <TabsTrigger value="content" className="gap-1">
                    <PenLine className="h-4 w-4" />
                    {isEnglish ? "Content" : "المحتوى"}
                  </TabsTrigger>
                  <TabsTrigger value="pricing" className="gap-1">
                    <DollarSign className="h-4 w-4" />
                    {isEnglish ? "Pricing" : "التسعير"}
                  </TabsTrigger>
                  <TabsTrigger value="images" className="gap-1">
                    <Image className="h-4 w-4" />
                    {isEnglish ? "Images" : "الصور"}
                  </TabsTrigger>
                  <TabsTrigger value="layout" className="gap-1">
                    <Layout className="h-4 w-4" />
                    {isEnglish ? "Layout" : "التخطيط"}
                  </TabsTrigger>
                  <TabsTrigger value="appearance" className="gap-1">
                    <Palette className="h-4 w-4" />
                    {isEnglish ? "Appearance" : "المظهر"}
                  </TabsTrigger>
                </TabsList>
                
                <TabsContent value="content">
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 gap-4">
                      <div>
                        <Label htmlFor="title-en" className="font-tajawal">
                          {isEnglish ? "Title (English)" : "العنوان (الإنجليزية)"}
                        </Label>
                        <Input 
                          id="title-en"
                          value={selectedService.title.en}
                          onChange={(e) => {
                            const updated = {
                              ...selectedService,
                              title: {
                                ...selectedService.title,
                                en: e.target.value
                              }
                            };
                            setSelectedService(updated);
                          }}
                          className="font-tajawal mt-1"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="title-ar" className="font-tajawal">
                          {isEnglish ? "Title (Arabic)" : "العنوان (العربية)"}
                        </Label>
                        <Input 
                          id="title-ar"
                          value={selectedService.title.ar}
                          onChange={(e) => {
                            const updated = {
                              ...selectedService,
                              title: {
                                ...selectedService.title,
                                ar: e.target.value
                              }
                            };
                            setSelectedService(updated);
                          }}
                          className="font-tajawal mt-1"
                          dir="rtl"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="desc-en" className="font-tajawal">
                          {isEnglish ? "Description (English)" : "الوصف (الإنجليزية)"}
                        </Label>
                        <Textarea 
                          id="desc-en"
                          value={selectedService.description.en}
                          onChange={(e) => {
                            const updated = {
                              ...selectedService,
                              description: {
                                ...selectedService.description,
                                en: e.target.value
                              }
                            };
                            setSelectedService(updated);
                          }}
                          className="font-tajawal mt-1"
                          rows={3}
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="desc-ar" className="font-tajawal">
                          {isEnglish ? "Description (Arabic)" : "الوصف (العربية)"}
                        </Label>
                        <Textarea 
                          id="desc-ar"
                          value={selectedService.description.ar}
                          onChange={(e) => {
                            const updated = {
                              ...selectedService,
                              description: {
                                ...selectedService.description,
                                ar: e.target.value
                              }
                            };
                            setSelectedService(updated);
                          }}
                          className="font-tajawal mt-1"
                          rows={3}
                          dir="rtl"
                        />
                      </div>
                    </div>
                    
                    <div className="flex justify-end">
                      <Button 
                        onClick={() => handleServiceUpdate(selectedService)}
                        className="font-tajawal"
                      >
                        <Save className="h-4 w-4 mr-2" />
                        {isEnglish ? "Update Content" : "تحديث المحتوى"}
                      </Button>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="pricing">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="price" className="font-tajawal">
                        {isEnglish ? "Price" : "السعر"}
                      </Label>
                      <Input 
                        id="price"
                        value={selectedService.price}
                        onChange={(e) => {
                          const updated = {
                            ...selectedService,
                            price: e.target.value
                          };
                          setSelectedService(updated);
                        }}
                        className="font-tajawal mt-1"
                      />
                    </div>
                    
                    <div className="flex justify-end">
                      <Button 
                        onClick={() => handleServiceUpdate(selectedService)}
                        className="font-tajawal"
                      >
                        <Save className="h-4 w-4 mr-2" />
                        {isEnglish ? "Update Price" : "تحديث السعر"}
                      </Button>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="images">
                  <div className="space-y-4">
                    <div className="border-2 border-dashed rounded-md p-6 text-center">
                      {selectedService.image_url ? (
                        <div className="relative">
                          <img 
                            src={selectedService.image_url} 
                            alt={selectedService.title.en}
                            className="mx-auto max-h-40 object-contain"
                          />
                          <Button 
                            variant="outline" 
                            size="sm"
                            className="absolute top-2 right-2 h-8 w-8 p-0"
                            onClick={() => {
                              const updated = {
                                ...selectedService,
                                image_url: null
                              };
                              setSelectedService(updated);
                            }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <div>
                          <Image className="h-10 w-10 mx-auto text-muted-foreground" />
                          <p className="mt-2 text-sm text-muted-foreground font-tajawal">
                            {isEnglish 
                              ? "Drag and drop an image, or click to select" 
                              : "اسحب وأفلت صورة، أو انقر للتحديد"}
                          </p>
                          <Input 
                            type="file"
                            className="hidden"
                            id="image-upload"
                            accept="image/*"
                            onChange={(e) => {
                              // In a real app, we would upload the file to storage
                              // and get back a URL. For now, just use a placeholder
                              const updated = {
                                ...selectedService,
                                image_url: e.target.files?.length 
                                  ? URL.createObjectURL(e.target.files[0]) 
                                  : null
                              };
                              setSelectedService(updated);
                            }}
                          />
                          <Button 
                            variant="outline" 
                            className="mt-2 font-tajawal"
                            onClick={() => {
                              document.getElementById("image-upload")?.click();
                            }}
                          >
                            {isEnglish ? "Select Image" : "اختيار صورة"}
                          </Button>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex justify-end">
                      <Button 
                        onClick={() => handleServiceUpdate(selectedService)}
                        className="font-tajawal"
                      >
                        <Save className="h-4 w-4 mr-2" />
                        {isEnglish ? "Update Image" : "تحديث الصورة"}
                      </Button>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="layout">
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="columns" className="font-tajawal">
                          {isEnglish ? "Columns" : "الأعمدة"}
                        </Label>
                        <select
                          id="columns"
                          value={layout.columns}
                          onChange={(e) => setLayout({...layout, columns: e.target.value})}
                          className="w-full h-10 px-3 py-2 border border-input rounded-md bg-background text-sm"
                        >
                          <option value="1">1</option>
                          <option value="2">2</option>
                          <option value="3">3</option>
                          <option value="4">4</option>
                        </select>
                      </div>
                      
                      <div>
                        <Label htmlFor="spacing" className="font-tajawal">
                          {isEnglish ? "Spacing" : "المسافات"}
                        </Label>
                        <select
                          id="spacing"
                          value={layout.spacing}
                          onChange={(e) => setLayout({...layout, spacing: e.target.value})}
                          className="w-full h-10 px-3 py-2 border border-input rounded-md bg-background text-sm"
                        >
                          <option value="small">{isEnglish ? "Small" : "صغير"}</option>
                          <option value="medium">{isEnglish ? "Medium" : "متوسط"}</option>
                          <option value="large">{isEnglish ? "Large" : "كبير"}</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="show-price"
                        checked={layout.showPrice}
                        onChange={(e) => setLayout({...layout, showPrice: e.target.checked})}
                        className="h-4 w-4"
                      />
                      <Label htmlFor="show-price" className="font-tajawal">
                        {isEnglish ? "Show Price" : "عرض السعر"}
                      </Label>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="show-button"
                        checked={layout.showButton}
                        onChange={(e) => setLayout({...layout, showButton: e.target.checked})}
                        className="h-4 w-4"
                      />
                      <Label htmlFor="show-button" className="font-tajawal">
                        {isEnglish ? "Show Button" : "عرض الزر"}
                      </Label>
                    </div>
                    
                    <div className="flex justify-end">
                      <Button 
                        className="font-tajawal"
                      >
                        <Save className="h-4 w-4 mr-2" />
                        {isEnglish ? "Update Layout" : "تحديث التخطيط"}
                      </Button>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="appearance">
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="card-bg" className="font-tajawal">
                          {isEnglish ? "Card Background" : "خلفية البطاقة"}
                        </Label>
                        <div className="flex mt-1">
                          <Input
                            type="color"
                            id="card-bg"
                            value={colors.cardBg}
                            onChange={(e) => setColors({...colors, cardBg: e.target.value})}
                            className="w-12 h-10 p-1"
                          />
                          <Input
                            type="text"
                            value={colors.cardBg}
                            onChange={(e) => setColors({...colors, cardBg: e.target.value})}
                            className="flex-1 ml-2"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <Label htmlFor="title-color" className="font-tajawal">
                          {isEnglish ? "Title Color" : "لون العنوان"}
                        </Label>
                        <div className="flex mt-1">
                          <Input
                            type="color"
                            id="title-color"
                            value={colors.titleColor}
                            onChange={(e) => setColors({...colors, titleColor: e.target.value})}
                            className="w-12 h-10 p-1"
                          />
                          <Input
                            type="text"
                            value={colors.titleColor}
                            onChange={(e) => setColors({...colors, titleColor: e.target.value})}
                            className="flex-1 ml-2"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <Label htmlFor="desc-color" className="font-tajawal">
                          {isEnglish ? "Description Color" : "لون الوصف"}
                        </Label>
                        <div className="flex mt-1">
                          <Input
                            type="color"
                            id="desc-color"
                            value={colors.descColor}
                            onChange={(e) => setColors({...colors, descColor: e.target.value})}
                            className="w-12 h-10 p-1"
                          />
                          <Input
                            type="text"
                            value={colors.descColor}
                            onChange={(e) => setColors({...colors, descColor: e.target.value})}
                            className="flex-1 ml-2"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <Label htmlFor="price-color" className="font-tajawal">
                          {isEnglish ? "Price Color" : "لون السعر"}
                        </Label>
                        <div className="flex mt-1">
                          <Input
                            type="color"
                            id="price-color"
                            value={colors.priceColor}
                            onChange={(e) => setColors({...colors, priceColor: e.target.value})}
                            className="w-12 h-10 p-1"
                          />
                          <Input
                            type="text"
                            value={colors.priceColor}
                            onChange={(e) => setColors({...colors, priceColor: e.target.value})}
                            className="flex-1 ml-2"
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-end">
                      <Button 
                        className="font-tajawal"
                      >
                        <Save className="h-4 w-4 mr-2" />
                        {isEnglish ? "Update Appearance" : "تحديث المظهر"}
                      </Button>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        ) : (
          <Card className="h-full flex items-center justify-center p-6">
            <div className="text-center">
              <Image className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="font-medium text-lg mb-2 font-tajawal">
                {isEnglish ? "No Service Selected" : "لم يتم تحديد خدمة"}
              </h3>
              <p className="text-muted-foreground mb-4 font-tajawal">
                {isEnglish 
                  ? "Select a service from the list or create a new one" 
                  : "حدد خدمة من القائمة أو قم بإنشاء خدمة جديدة"}
              </p>
              <Button 
                variant="outline"
                onClick={handleAddService}
                className="font-tajawal"
              >
                <Plus className="h-4 w-4 mr-2" />
                {isEnglish ? "Create New Service" : "إنشاء خدمة جديدة"}
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};
