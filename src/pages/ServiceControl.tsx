
import { useContext, useEffect, useState } from "react";
import { LanguageContext } from "../App";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, Plus, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Card, 
  CardContent, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";

interface Service {
  id: string;
  title_en: string;
  title_ar: string;
  description_en: string;
  description_ar: string;
  price: string;
  image_url: string | null;
  form_type: string;
  created_at?: string;
}

// List of available form types
const formTypes = [
  { value: "special-requests", label_en: "Special Requests Form", label_ar: "نموذج الطلبات الخاصة" },
  { value: "cruise", label_en: "Cruise Form", label_ar: "نموذج الرحلات البحرية" },
  { value: "visa", label_en: "Visa Form", label_ar: "نموذج التأشيرات" },
  { value: "car", label_en: "Car Rental Form", label_ar: "نموذج تأجير السيارات" },
  { value: "package", label_en: "Travel Package Form", label_ar: "نموذج الباقات السياحية" },
];

// Default service template
const defaultService: Service = {
  id: "",
  title_en: "",
  title_ar: "",
  description_en: "",
  description_ar: "",
  price: "",
  image_url: null,
  form_type: "special-requests",
};

const ServiceControl = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingService, setEditingService] = useState<Service>(defaultService);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Function to load services from the database
  const loadServices = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .order("created_at", { ascending: true });

      if (error) {
        throw error;
      }

      setServices(data as Service[] || []);
    } catch (error) {
      console.error("Error loading services:", error);
      toast({
        variant: "destructive",
        title: isEnglish ? "Error" : "خطأ",
        description: isEnglish 
          ? "Failed to load services. Please try again."
          : "فشل في تحميل الخدمات. يرجى المحاولة مرة أخرى.",
      });
    } finally {
      setLoading(false);
    }
  };

  // Function to handle form submission
  const handleSubmit = async () => {
    try {
      // Validate fields
      if (!editingService.title_en || !editingService.title_ar || 
          !editingService.description_en || !editingService.description_ar || 
          !editingService.price || !editingService.form_type) {
        toast({
          variant: "destructive",
          title: isEnglish ? "Missing Fields" : "حقول مفقودة",
          description: isEnglish 
            ? "Please fill in all required fields."
            : "يرجى ملء جميع الحقول المطلوبة.",
        });
        return;
      }

      // Handle image upload if there is a new image
      let imageUrl = editingService.image_url;
      if (imageFile) {
        // Create the storage bucket if it doesn't exist
        try {
          const { error: bucketError } = await supabase.storage.createBucket('services', {
            public: true,
            fileSizeLimit: 10485760, // 10MB
          });
          
          if (bucketError && bucketError.message !== 'Bucket already exists') {
            console.error('Error creating bucket:', bucketError);
          }
        } catch (bucketCreateError) {
          console.error('Error creating bucket:', bucketCreateError);
        }
        
        const fileExt = imageFile.name.split('.').pop();
        const fileName = `${Date.now()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('services')
          .upload(filePath, imageFile);

        if (uploadError) {
          throw uploadError;
        }

        const { data: publicUrlData } = supabase.storage
          .from('services')
          .getPublicUrl(filePath);

        imageUrl = publicUrlData.publicUrl;
      }

      const serviceData = {
        ...editingService,
        image_url: imageUrl,
        updated_at: new Date().toISOString(),
      };

      if (isAddingNew) {
        // Create new service
        const { error } = await supabase
          .from("services")
          .insert([{ ...serviceData, id: undefined }]);
          
        if (error) throw error;
      } else {
        // Update existing service
        const { id, created_at, ...updateData } = serviceData;
        const { error } = await supabase
          .from("services")
          .update(updateData)
          .eq("id", id);
          
        if (error) throw error;
      }

      toast({
        title: isEnglish 
          ? (isAddingNew ? "Service Created" : "Service Updated") 
          : (isAddingNew ? "تم إنشاء الخدمة" : "تم تحديث الخدمة"),
        description: isEnglish
          ? "Your changes have been saved successfully." 
          : "تم حفظ التغييرات بنجاح.",
      });

      // Reset form and reload services
      setEditingService(defaultService);
      setIsAddingNew(false);
      setImageFile(null);
      setUploadProgress(0);
      loadServices();
    } catch (error) {
      console.error("Error saving service:", error);
      toast({
        variant: "destructive",
        title: isEnglish ? "Error" : "خطأ",
        description: isEnglish 
          ? "Failed to save service. Please try again."
          : "فشل في حفظ الخدمة. يرجى المحاولة مرة أخرى.",
      });
    }
  };

  // Function to delete a service
  const handleDelete = async (id: string) => {
    try {
      const { error } = await supabase
        .from("services")
        .delete()
        .eq("id", id);
        
      if (error) throw error;

      toast({
        title: isEnglish ? "Service Deleted" : "تم حذف الخدمة",
        description: isEnglish
          ? "The service has been removed successfully."
          : "تم إزالة الخدمة بنجاح.",
      });

      loadServices();
    } catch (error) {
      console.error("Error deleting service:", error);
      toast({
        variant: "destructive",
        title: isEnglish ? "Error" : "خطأ",
        description: isEnglish 
          ? "Failed to delete service. Please try again."
          : "فشل في حذف الخدمة. يرجى المحاولة مرة أخرى.",
      });
    }
  };

  // Function to handle image file selection
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  // Effect to load services on component mount
  useEffect(() => {
    loadServices();
  }, []);

  // Redirect to home if not authenticated
  useEffect(() => {
    const checkAuth = async () => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) {
        toast({
          variant: "destructive",
          title: isEnglish ? "Access Denied" : "تم رفض الوصول",
          description: isEnglish 
            ? "You must be logged in to access the admin area."
            : "يجب أن تكون مسجلاً لدخول منطقة الإدارة.",
        });
        navigate("/admin-login");
      }
    };
    
    checkAuth();
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold font-tajawal">
            {isEnglish ? "Service Control" : "إدارة الخدمات"}
          </h1>
          <Button onClick={() => navigate("/")} variant="outline">
            {isEnglish ? "Back to Home" : "العودة للرئيسية"}
          </Button>
        </div>

        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            {isEnglish
              ? "Manage the services displayed on the homepage."
              : "إدارة الخدمات المعروضة على الصفحة الرئيسية."}
          </p>
          <Dialog>
            <DialogTrigger asChild>
              <Button 
                onClick={() => {
                  setEditingService(defaultService);
                  setIsAddingNew(true);
                  setImageFile(null);
                }}
              >
                <Plus className="mr-2 h-4 w-4" />
                {isEnglish ? "Add New Service" : "إضافة خدمة جديدة"}
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>
                  {isEnglish 
                    ? (isAddingNew ? "Add New Service" : "Edit Service") 
                    : (isAddingNew ? "إضافة خدمة جديدة" : "تعديل الخدمة")}
                </DialogTitle>
              </DialogHeader>
              
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">
                      {isEnglish ? "Title (English)" : "العنوان (بالإنجليزية)"}
                    </label>
                    <Input
                      value={editingService.title_en}
                      onChange={(e) => setEditingService({...editingService, title_en: e.target.value})}
                      placeholder={isEnglish ? "Service title in English" : "عنوان الخدمة بالإنجليزية"}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">
                      {isEnglish ? "Title (Arabic)" : "العنوان (بالعربية)"}
                    </label>
                    <Input
                      value={editingService.title_ar}
                      onChange={(e) => setEditingService({...editingService, title_ar: e.target.value})}
                      placeholder={isEnglish ? "Service title in Arabic" : "عنوان الخدمة بالعربية"}
                      className="font-tajawal"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">
                      {isEnglish ? "Description (English)" : "الوصف (بالإنجليزية)"}
                    </label>
                    <Textarea
                      value={editingService.description_en}
                      onChange={(e) => setEditingService({...editingService, description_en: e.target.value})}
                      placeholder={isEnglish ? "Service description in English" : "وصف الخدمة بالإنجليزية"}
                      rows={3}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">
                      {isEnglish ? "Description (Arabic)" : "الوصف (بالعربية)"}
                    </label>
                    <Textarea
                      value={editingService.description_ar}
                      onChange={(e) => setEditingService({...editingService, description_ar: e.target.value})}
                      placeholder={isEnglish ? "Service description in Arabic" : "وصف الخدمة بالعربية"}
                      rows={3}
                      className="font-tajawal"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">
                      {isEnglish ? "Price" : "السعر"}
                    </label>
                    <Input
                      value={editingService.price}
                      onChange={(e) => setEditingService({...editingService, price: e.target.value})}
                      placeholder={isEnglish ? "e.g. 'From 500 SAR'" : "مثال: 'من 500 ريال'"}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">
                      {isEnglish ? "Form Type" : "نوع النموذج"}
                    </label>
                    <Select
                      value={editingService.form_type}
                      onValueChange={(value) => setEditingService({...editingService, form_type: value})}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder={isEnglish ? "Select a form" : "اختر نموذجًا"} />
                      </SelectTrigger>
                      <SelectContent>
                        {formTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {isEnglish ? type.label_en : type.label_ar}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium">
                    {isEnglish ? "Image" : "الصورة"}
                  </label>
                  <div className="flex items-center gap-4">
                    {(editingService.image_url || imageFile) && (
                      <div className="w-16 h-16 rounded-md overflow-hidden">
                        <img
                          src={imageFile ? URL.createObjectURL(imageFile) : editingService.image_url || ''}
                          alt={editingService.title_en}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <Input
                      type="file"
                      onChange={handleImageChange}
                      accept="image/*"
                      className="flex-1"
                    />
                  </div>
                </div>
              </div>
              
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline" className="mr-2">
                    {isEnglish ? "Cancel" : "إلغاء"}
                  </Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button onClick={handleSubmit}>
                    {isEnglish ? "Save" : "حفظ"}
                  </Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Card key={service.id} className="overflow-hidden">
                {service.image_url && (
                  <div className="h-40 overflow-hidden">
                    <img
                      src={service.image_url}
                      alt={service.title_en}
                      className="w-full h-full object-cover transition-transform hover:scale-105"
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="font-tajawal">
                    {isEnglish ? service.title_en : service.title_ar}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4 font-tajawal line-clamp-2">
                    {isEnglish ? service.description_en : service.description_ar}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-primary font-medium">{service.price}</span>
                    <span className="text-xs text-gray-500">
                      {formTypes.find(t => t.value === service.form_type)
                        ? (isEnglish 
                            ? formTypes.find(t => t.value === service.form_type)?.label_en 
                            : formTypes.find(t => t.value === service.form_type)?.label_ar)
                        : service.form_type}
                    </span>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        variant="outline" 
                        onClick={() => {
                          setEditingService(service);
                          setIsAddingNew(false);
                          setImageFile(null);
                        }}
                      >
                        {isEnglish ? "Edit" : "تعديل"}
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[600px]">
                      <DialogHeader>
                        <DialogTitle>
                          {isEnglish ? "Edit Service" : "تعديل الخدمة"}
                        </DialogTitle>
                      </DialogHeader>
                      
                      <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm font-medium">
                              {isEnglish ? "Title (English)" : "العنوان (بالإنجليزية)"}
                            </label>
                            <Input
                              value={editingService.title_en}
                              onChange={(e) => setEditingService({...editingService, title_en: e.target.value})}
                              placeholder={isEnglish ? "Service title in English" : "عنوان الخدمة بالإنجليزية"}
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium">
                              {isEnglish ? "Title (Arabic)" : "العنوان (بالعربية)"}
                            </label>
                            <Input
                              value={editingService.title_ar}
                              onChange={(e) => setEditingService({...editingService, title_ar: e.target.value})}
                              placeholder={isEnglish ? "Service title in Arabic" : "عنوان الخدمة بالعربية"}
                              className="font-tajawal"
                            />
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm font-medium">
                              {isEnglish ? "Description (English)" : "الوصف (بالإنجليزية)"}
                            </label>
                            <Textarea
                              value={editingService.description_en}
                              onChange={(e) => setEditingService({...editingService, description_en: e.target.value})}
                              placeholder={isEnglish ? "Service description in English" : "وصف الخدمة بالإنجليزية"}
                              rows={3}
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium">
                              {isEnglish ? "Description (Arabic)" : "الوصف (بالعربية)"}
                            </label>
                            <Textarea
                              value={editingService.description_ar}
                              onChange={(e) => setEditingService({...editingService, description_ar: e.target.value})}
                              placeholder={isEnglish ? "Service description in Arabic" : "وصف الخدمة بالعربية"}
                              rows={3}
                              className="font-tajawal"
                            />
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm font-medium">
                              {isEnglish ? "Price" : "السعر"}
                            </label>
                            <Input
                              value={editingService.price}
                              onChange={(e) => setEditingService({...editingService, price: e.target.value})}
                              placeholder={isEnglish ? "e.g. 'From 500 SAR'" : "مثال: 'من 500 ريال'"}
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium">
                              {isEnglish ? "Form Type" : "نوع النموذج"}
                            </label>
                            <Select
                              value={editingService.form_type}
                              onValueChange={(value) => setEditingService({...editingService, form_type: value})}
                            >
                              <SelectTrigger className="w-full">
                                <SelectValue placeholder={isEnglish ? "Select a form" : "اختر نموذجًا"} />
                              </SelectTrigger>
                              <SelectContent>
                                {formTypes.map((type) => (
                                  <SelectItem key={type.value} value={type.value}>
                                    {isEnglish ? type.label_en : type.label_ar}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        
                        <div>
                          <label className="text-sm font-medium">
                            {isEnglish ? "Image" : "الصورة"}
                          </label>
                          <div className="flex items-center gap-4">
                            {(editingService.image_url || imageFile) && (
                              <div className="w-16 h-16 rounded-md overflow-hidden">
                                <img
                                  src={imageFile ? URL.createObjectURL(imageFile) : editingService.image_url || ''}
                                  alt={editingService.title_en}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            )}
                            <Input
                              type="file"
                              onChange={handleImageChange}
                              accept="image/*"
                              className="flex-1"
                            />
                          </div>
                        </div>
                      </div>
                      
                      <DialogFooter>
                        <DialogClose asChild>
                          <Button variant="outline" className="mr-2">
                            {isEnglish ? "Cancel" : "إلغاء"}
                          </Button>
                        </DialogClose>
                        <DialogClose asChild>
                          <Button onClick={handleSubmit}>
                            {isEnglish ? "Save" : "حفظ"}
                          </Button>
                        </DialogClose>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="destructive" size="icon">
                        <Trash className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                      <DialogHeader>
                        <DialogTitle>
                          {isEnglish ? "Delete Service" : "حذف الخدمة"}
                        </DialogTitle>
                      </DialogHeader>
                      <div className="py-4">
                        <p>
                          {isEnglish
                            ? `Are you sure you want to delete "${service.title_en}"? This action cannot be undone.`
                            : `هل أنت متأكد أنك تريد حذف "${service.title_ar}"؟ لا يمكن التراجع عن هذا الإجراء.`}
                        </p>
                      </div>
                      <DialogFooter>
                        <DialogClose asChild>
                          <Button variant="outline" className="mr-2">
                            {isEnglish ? "Cancel" : "إلغاء"}
                          </Button>
                        </DialogClose>
                        <DialogClose asChild>
                          <Button 
                            variant="destructive" 
                            onClick={() => handleDelete(service.id)}
                          >
                            {isEnglish ? "Delete" : "حذف"}
                          </Button>
                        </DialogClose>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ServiceControl;
