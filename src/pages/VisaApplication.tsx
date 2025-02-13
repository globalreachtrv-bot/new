import { useContext, useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { motion, AnimatePresence } from "framer-motion";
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
import { useNavigate } from "react-router-dom";

const VisaApplication = () => {
  const { visaType } = useParams();
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();
  const [date, setDate] = useState<Date>();
  const [numberOfTravellers, setNumberOfTravellers] = useState<number>(1);
  const [totalPrice, setTotalPrice] = useState<number>(950);

  // Redirect if not USA visa
  useEffect(() => {
    if (visaType !== 'usa-visa' && visaType !== 'تأشيرة-أمريكا') {
      navigate('/visas');
    }
  }, [visaType, navigate]);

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
      price: "Price",
      totalPrice: "Total Price"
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
      price: "السعر",
      totalPrice: "السعر الإجمالي"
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
  const pricePerPerson = 950;

  useEffect(() => {
    setTotalPrice(pricePerPerson * numberOfTravellers);
  }, [numberOfTravellers]);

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
          <motion.p 
            key={totalPrice}
            initial={{ scale: 1 }}
            animate={{ scale: [1, 1.05, 1] }}
            className="text-2xl font-tajawal text-accent mt-2"
          >
            {isEnglish ? `Total Price: $${totalPrice}` : `السعر الإجمالي: ${totalPrice} ريال`}
          </motion.p>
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
                <Label>{text.price}</Label>
                <div className="h-10 px-4 py-2 border rounded-md bg-gray-50 text-gray-600 flex items-center justify-between">
                  <span>{isEnglish ? "Price per person:" : "السعر للشخص:"}</span>
                  <span className="font-bold">
                    {pricePerPerson} {isEnglish ? "SAR" : "ريال"}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-primary/5 rounded-md">
              <div className="text-lg font-bold text-primary mb-2">
                {text.totalPrice}
              </div>
              <motion.div
                key={totalPrice}
                initial={{ scale: 1 }}
                animate={{ scale: [1, 1.05, 1] }}
                className="text-xl font-bold text-accent"
              >
                {totalPrice} {isEnglish ? "SAR" : "ريال"}
              </motion.div>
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
              <Select required>
                <SelectTrigger className="w-full font-tajawal">
                  <SelectValue placeholder={text.selectNationality} />
                </SelectTrigger>
                <SelectContent>
                  {nationalities.map((nationality) => (
                    <SelectItem 
                      key={nationality.en.toLowerCase()} 
                      value={nationality.en.toLowerCase()}
                    >
                      {isEnglish ? nationality.en : nationality.ar}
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
