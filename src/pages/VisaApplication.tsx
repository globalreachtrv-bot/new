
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
import { CalendarIcon } from "lucide-react";
import { LanguageContext } from "../App";

const VisaApplication = () => {
  const { visaType } = useParams();
  const { isEnglish } = useContext(LanguageContext);
  const [date, setDate] = useState<Date>();

  const content = {
    en: {
      title: "Visa Application",
      firstName: "First Name",
      lastName: "Last Name",
      travelDate: "Travel Date",
      nationality: "Nationality",
      submit: "Submit Application",
      selectDate: "Select date",
      selectNationality: "Select nationality"
    },
    ar: {
      title: "طلب تأشيرة",
      firstName: "الاسم الأول",
      lastName: "اسم العائلة",
      travelDate: "تاريخ السفر",
      nationality: "الجنسية",
      submit: "تقديم الطلب",
      selectDate: "اختر التاريخ",
      selectNationality: "اختر الجنسية"
    }
  };

  const nationalities = [
    "Saudi",
    "Emirati",
    "Kuwaiti",
    "Omani",
    "Bahraini",
    "Qatari",
    "American",
    "British",
    "Canadian",
    "Australian",
    "Indian",
    "Pakistani",
    "Egyptian",
    "Jordanian",
    "Lebanese"
  ];

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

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
                    <SelectItem key={nationality.toLowerCase()} value={nationality.toLowerCase()}>
                      {nationality}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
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
