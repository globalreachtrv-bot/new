import { useContext, useState } from "react";
import { useParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from "date-fns";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { CalendarIcon, Loader2, Upload } from "lucide-react";
import { LanguageContext } from "../App";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

interface UploadedFile {
  file: File;
  travelerId: number;
}

const VisaApplication = () => {
  const { visaType } = useParams();
  const { isEnglish } = useContext(LanguageContext);
  const [date, setDate] = useState<Date>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    numberOfTravellers: "1",
    nationality: "",
    phone: "",
    email: "",
  });

  const content = {
    en: {
      title: "Visa Application",
      firstName: "First Name",
      lastName: "Last Name",
      travelDate: "Travel Date",
      nationality: "Nationality",
      submit: "Submit Application",
      selectDate: "Select date",
      selectNationality: "Select nationality",
      numberOfTravellers: "Number of Travellers",
      passportPhoto: "Upload Passport Photo",
      phoneNumber: "Phone Number",
      emailAddress: "Email Address",
      uploadInstructions: "Click to upload or drag and drop",
      uploadFormat: "PNG, JPG or PDF up to 5MB"
    },
    ar: {
      title: "طلب تأشيرة",
      firstName: "الاسم الأول",
      lastName: "اسم العائلة",
      travelDate: "تاريخ السفر",
      nationality: "الجنسية",
      submit: "تقديم الطلب",
      selectDate: "اختر التاريخ",
      selectNationality: "اختر الجنسية",
      numberOfTravellers: "عدد المسافرين",
      passportPhoto: "تحميل صورة جواز السفر",
      phoneNumber: "رقم الهاتف",
      emailAddress: "البريد الإلكتروني",
      uploadInstructions: "انقر للتحميل أو اسحب وأفلت",
      uploadFormat: "PNG أو JPG أو PDF حتى 5 ميجابايت"
    }
  };

  const nationalities = [
    { en: "Saudi", ar: "سعودي" },
    { en: "Emirati", ar: "إماراتي" },
    { en: "Kuwaiti", ar: "كويتي" },
    { en: "Omani", ar: "عماني" },
    { en: "Bahraini", ar: "بحريني" },
    { en: "Qatari", ar: "قطري" },
    { en: "American", ar: "أمريكي" },
    { en: "British", ar: "بريطاني" },
    { en: "Canadian", ar: "كندي" },
    { en: "Australian", ar: "أسترالي" },
    { en: "Indian", ar: "هندي" },
    { en: "Pakistani", ar: "باكستاني" },
    { en: "Egyptian", ar: "مصري" },
    { en: "Jordanian", ar: "أردني" },
    { en: "Lebanese", ar: "لبناني" }
  ];

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
    
    // Reset uploaded files when number of travelers changes
    if (id === 'numberOfTravellers') {
      setUploadedFiles([]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, travelerId: number) => {
    if (e.target.files && e.target.files[0]) {
      const newFile = e.target.files[0];
      
      setUploadedFiles(prev => {
        // Remove any existing file for this traveler
        const filtered = prev.filter(f => f.travelerId !== travelerId);
        return [...filtered, { file: newFile, travelerId }];
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const photoPaths: string[] = [];

      // Upload each passport photo
      for (const uploadedFile of uploadedFiles) {
        if (uploadedFile.file) {
          const formData = new FormData();
          formData.append('file', uploadedFile.file);

          const { data, error: uploadError } = await supabase.functions.invoke('upload-passport-photo', {
            body: formData,
            headers: {
              'Content-Type': 'multipart/form-data',
            },
          });

          if (uploadError) {
            console.error('Upload error:', uploadError);
            throw new Error('Failed to upload passport photo');
          }

          if (data?.filePath) {
            photoPaths.push(data.filePath);
          }
        }
      }

      // Send the email with all the data
      const submissionData = {
        ...formData,
        visaType,
        travelDate: date?.toISOString(),
        passportPhotoPaths: photoPaths,
        formType: 'Visa Application'
      };

      console.log('Submitting data:', submissionData);

      const { error: emailError } = await supabase.functions.invoke('send-booking-email', {
        body: submissionData
      });

      if (emailError) {
        console.error('Email error:', emailError);
        throw emailError;
      }

      toast.success(isEnglish ? 
        "Visa application submitted successfully!" : 
        "تم تقديم طلب التأشيرة بنجاح!"
      );

      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        numberOfTravellers: "1",
        nationality: "",
        phone: "",
        email: "",
      });
      setDate(undefined);
      setUploadedFiles([]);

    } catch (error) {
      console.error('Error submitting visa application:', error);
      toast.error(isEnglish ? 
        "Error submitting application. Please try again." : 
        "خطأ في تقديم الطلب. يرجى المحاولة مرة أخرى."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderUploadBoxes = () => {
    const numberOfTravellers = parseInt(formData.numberOfTravellers) || 1;
    const boxes = [];

    for (let i = 0; i < numberOfTravellers; i++) {
      const uploadedFile = uploadedFiles.find(f => f.travelerId === i);
      
      boxes.push(
        <div key={i} className="space-y-2">
          <Label htmlFor={`passport-upload-${i}`}>
            {isEnglish ? 
              `Passport Photo - Traveler ${i + 1}` : 
              `صورة جواز السفر - المسافر ${i + 1}`}
          </Label>
          <div className="flex justify-center">
            <div className="mt-2 rounded-lg border border-dashed border-gray-300 px-2 py-4 w-64">
              <div className="text-center">
                <Upload className="mx-auto h-8 w-8 text-gray-400" />
                <div className="mt-2 flex text-sm leading-6 text-gray-600">
                  <label
                    htmlFor={`passport-upload-${i}`}
                    className="relative cursor-pointer rounded-md bg-white font-semibold text-primary focus-within:outline-none focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 hover:text-primary/80"
                  >
                    <span className="text-xs">{text.uploadInstructions}</span>
                    <Input
                      id={`passport-upload-${i}`}
                      name={`passport-upload-${i}`}
                      type="file"
                      className="sr-only"
                      accept="image/*,.pdf"
                      onChange={(e) => handleFileChange(e, i)}
                    />
                  </label>
                </div>
                <p className="text-xs leading-5 text-gray-600">{text.uploadFormat}</p>
                {uploadedFile && (
                  <p className="mt-1 text-xs text-gray-600">
                    {uploadedFile.file.name}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      );
    }

    return boxes;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-tajawal font-bold text-primary mb-4">
            {text.title} - {visaType?.split('-').join(' ').toUpperCase()}
          </h1>
        </motion.div>

        <Card className="max-w-2xl mx-auto p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="firstName">{text.firstName}</Label>
              <Input 
                id="firstName" 
                className="font-tajawal" 
                required 
                value={formData.firstName}
                onChange={handleInputChange}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="lastName">{text.lastName}</Label>
              <Input 
                id="lastName" 
                className="font-tajawal" 
                required 
                value={formData.lastName}
                onChange={handleInputChange}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="numberOfTravellers">{text.numberOfTravellers}</Label>
              <Input 
                id="numberOfTravellers" 
                type="number" 
                min="1"
                max="10"
                className="font-tajawal" 
                required 
                value={formData.numberOfTravellers}
                onChange={handleInputChange}
              />
            </div>

            <div className="space-y-2">
              <Label>{text.travelDate}</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : text.selectDate}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                    required
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label>{text.nationality}</Label>
              <Select 
                required
                onValueChange={(value) => setFormData(prev => ({ ...prev, nationality: value }))}
                value={formData.nationality}
              >
                <SelectTrigger className="w-full font-tajawal bg-white">
                  <SelectValue placeholder={text.selectNationality} />
                </SelectTrigger>
                <SelectContent className="bg-white">
                  {nationalities.map((nationality) => (
                    <SelectItem 
                      key={nationality.en.toLowerCase()} 
                      value={nationality.en.toLowerCase()}
                      className="bg-white hover:bg-accent/20"
                    >
                      {isEnglish ? nationality.en : `${nationality.ar} - ${nationality.en}`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">{text.phoneNumber}</Label>
              <Input 
                id="phone" 
                type="tel" 
                className="font-tajawal" 
                required 
                value={formData.phone}
                onChange={handleInputChange}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">{text.emailAddress}</Label>
              <Input 
                id="email" 
                type="email" 
                className="font-tajawal" 
                required 
                value={formData.email}
                onChange={handleInputChange}
              />
            </div>

            {/* Dynamic upload boxes */}
            <div className="space-y-6">
              {renderUploadBoxes()}
            </div>

            <Button 
              type="submit" 
              className="w-full font-tajawal"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              {text.submit}
            </Button>
          </form>
        </Card>
      </main>
    </div>
  );
};

export default VisaApplication;
