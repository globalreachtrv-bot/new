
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
import { CalendarIcon, Upload } from "lucide-react";
import { LanguageContext } from "../App";

const VisaApplication = () => {
  const { visaType } = useParams();
  const { isEnglish } = useContext(LanguageContext);
  const [date, setDate] = useState<Date>();
  const [numberOfTravellers, setNumberOfTravellers] = useState<number>(1);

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
      uploadFormat: "PNG, JPG or PDF up to 5MB",
      price: "Visa Price"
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
      uploadFormat: "PNG أو JPG أو PDF حتى 5 ميجابايت",
      price: "سعر التأشيرة"
    }
  };

  const visaPrices = {
    'usa-visa': { en: "5700", ar: "5700" },
    'تأشيرة-أمريكا': { en: "5700", ar: "5700" },
    'uk-visa': { en: "120", ar: "450" },
    'schengen-visa': { en: "80", ar: "300" },
    'russia-visa': { en: "90", ar: "340" },
    'china-visa': { en: "140", ar: "525" },
    'algeria-visa': { en: "85", ar: "320" },
    'canada-visa': { en: "100", ar: "375" },
    'japan-visa': { en: "40", ar: "150" },
    'india-visa': { en: "25", ar: "95" },
    'vietnam-visa': { en: "25", ar: "95" },
    'ethiopia-visa': { en: "52", ar: "195" },
    'mongolia-visa': { en: "60", ar: "225" },
    'dubai-visa': { en: "90", ar: "340" },
    'brazil-visa': { en: "45", ar: "170" },
    'congo-visa': { en: "70", ar: "260" }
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

  const isUSAVisa = visaType?.toLowerCase() === 'usa-visa' || 
                   visaType === 'تأشيرة-أمريكا';

  const getVisaPrice = () => {
    if (!visaType) return isEnglish ? "Price not available" : "السعر غير متوفر";
    
    const normalizedVisaType = visaType.toLowerCase();
    const basePrice = visaPrices[normalizedVisaType as keyof typeof visaPrices]?.[currentLang] ||
                     visaPrices['usa-visa'][currentLang];
    
    if (!basePrice) return isEnglish ? "Price not available" : "السعر غير متوفر";
    
    const totalPrice = Number(basePrice) * numberOfTravellers;
    
    const priceText = isEnglish 
      ? `Starting from $${totalPrice}` 
      : `${totalPrice} ريال`;

    return (
      <span className={cn(
        "text-2xl font-tajawal",
        isUSAVisa && "text-[#ea384c] font-bold"
      )}>
        {priceText}
      </span>
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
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
          <div className="text-2xl font-tajawal text-accent mt-2">
            {getVisaPrice()}
          </div>
        </motion.div>

        <Card className="max-w-2xl mx-auto p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="firstName">{text.firstName}</Label>
              <Input id="firstName" className="font-tajawal" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="lastName">{text.lastName}</Label>
              <Input id="lastName" className="font-tajawal" required />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="numberOfTravellers">{text.numberOfTravellers}</Label>
                <Input 
                  id="numberOfTravellers" 
                  type="number" 
                  min="1"
                  value={numberOfTravellers}
                  onChange={(e) => setNumberOfTravellers(Number(e.target.value))}
                  className="font-tajawal" 
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label>{text.nationality}</Label>
                <Select required>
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
              <Label htmlFor="phone">{text.phoneNumber}</Label>
              <Input 
                id="phone" 
                type="tel" 
                className="font-tajawal" 
                required 
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">{text.emailAddress}</Label>
              <Input 
                id="email" 
                type="email" 
                className="font-tajawal" 
                required 
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="passportPhoto">{text.passportPhoto}</Label>
              <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-300 px-6 py-10">
                <div className="text-center">
                  <Upload className="mx-auto h-12 w-12 text-gray-400" />
                  <div className="mt-4 flex text-sm leading-6 text-gray-600">
                    <label
                      htmlFor="passport-upload"
                      className="relative cursor-pointer rounded-md bg-white font-semibold text-primary focus-within:outline-none focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 hover:text-primary/80"
                    >
                      <span>{text.uploadInstructions}</span>
                      <Input
                        id="passport-upload"
                        name="passport-upload"
                        type="file"
                        className="sr-only"
                        accept="image/*,.pdf"
                        required
                      />
                    </label>
                  </div>
                  <p className="text-xs leading-5 text-gray-600">{text.uploadFormat}</p>
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full font-tajawal">
              {text.submit}
            </Button>
          </form>
        </Card>
      </main>
    </div>
  );
};

export default VisaApplication;
