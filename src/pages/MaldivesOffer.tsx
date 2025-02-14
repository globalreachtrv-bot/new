import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CalendarIcon, Send, UserRound, Phone, Mail, MessageCircle } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { Separator } from "@/components/ui/separator";

const MaldivesOffer = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();
  const [date, setDate] = useState<Date>();

  const content = {
    en: {
      title: "Maldives Honeymoon Dream",
      subtitle: "Choose your perfect honeymoon resort",
      bookNow: "Book Now",
      whatsapp: {
        title: "Contact us on WhatsApp",
        description: "Get instant response from our travel experts",
        button: "Chat on WhatsApp"
      },
      resorts: [
        {
          name: "Nooe Maldives Resort",
          description: "4 Nights\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "14,000 SAR",
          image: "/lovable-uploads/85409ac3-8fc8-4fa8-8075-3f854a85572c.png"
        },
        {
          name: "Joy Island Resort",
          description: "4 Nights\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "14,000 SAR",
          image: "/lovable-uploads/51b661bb-6a4c-4191-904e-94b30ad44938.png"
        },
        {
          name: "Kandima Maldives Resort",
          description: "4 Nights\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "14,000 SAR",
          image: "/lovable-uploads/287e2a53-5e97-4fb5-abde-1309426ecd56.png"
        },
        {
          name: "Madifushi Resort",
          description: "4 Nights\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "14,000 SAR",
          image: "/lovable-uploads/4a2f141b-adc4-4353-9e74-8a71918d8fb2.png"
        }
      ],
      form: {
        name: "Name",
        phone: "Phone Number",
        email: "Email",
        travelDate: "Travel Date",
        submit: "Send Request",
        selectDate: "Select date",
        success: "Request sent successfully!"
      }
    },
    ar: {
      title: "حلم شهر العسل في المالديف",
      subtitle: "اختر منتجعك المثالي لشهر العسل",
      bookNow: "احجز الآن",
      whatsapp: {
        title: "تواصل معنا عبر واتساب",
        description: "احصل على رد فوري من خبراء السفر لدينا",
        button: "دردش عبر واتساب"
      },
      resorts: [
        {
          name: "منتجع Nooe Maldives",
          description: "4 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          image: "/lovable-uploads/85409ac3-8fc8-4fa8-8075-3f854a85572c.png",
          price: "14,000 ريال"
        },
        {
          name: "منتجع Joy Island",
          description: "4 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "14,000 ريال",
          image: "/lovable-uploads/51b661bb-6a4c-4191-904e-94b30ad44938.png"
        },
        {
          name: "منتجع Kandima Maldives",
          description: "4 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "14,000 ريال",
          image: "/lovable-uploads/287e2a53-5e97-4fb5-abde-1309426ecd56.png"
        },
        {
          name: "منتجع Madifushi Resort",
          description: "4 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "14,000 ريال",
          image: "/lovable-uploads/4a2f141b-adc4-4353-9e74-8a71918d8fb2.png"
        }
      ],
      form: {
        name: "الاسم",
        phone: "رقم الهاتف",
        email: "البريد الإلكتروني",
        travelDate: "تاريخ السفر",
        submit: "إرسال الطلب",
        selectDate: "اختر التاريخ",
        success: "تم إرسال الطلب بنجاح!"
      }
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(text.form.success);
  };

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/966123456789', '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12 mt-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-primary font-tajawal mb-6">
            {text.title}
          </h1>
          <p className="text-xl text-gray-600 font-tajawal">
            {text.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-12">
          {text.resorts.map((resort, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={resort.image} 
                    alt={resort.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 space-y-3">
                  <h3 className="text-lg font-bold font-tajawal">
                    {resort.name}
                  </h3>
                  <p className="text-sm text-gray-600 font-tajawal whitespace-pre-line">
                    {resort.description}
                  </p>
                  <div className="pt-2">
                    <p className="text-[#ea384c] font-bold font-tajawal text-lg mb-2">
                      {resort.price}
                    </p>
                    <Button
                      onClick={() => {
                        const formElement = document.getElementById('booking-form');
                        if (formElement) {
                          formElement.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="w-full bg-accent hover:bg-accent/90 text-white"
                    >
                      {text.bookNow}
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            id="booking-form"
            className="bg-white rounded-xl shadow-lg p-8 mb-8"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="font-tajawal flex items-center gap-2">
                    <UserRound className="w-4 h-4" />
                    {text.form.name}
                  </Label>
                  <Input required className="font-tajawal" />
                </div>
                <div className="space-y-2">
                  <Label className="font-tajawal flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    {text.form.phone}
                  </Label>
                  <Input required type="tel" className="font-tajawal" dir="ltr" />
                </div>
                <div className="space-y-2">
                  <Label className="font-tajawal flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    {text.form.email}
                  </Label>
                  <Input required type="email" className="font-tajawal" dir="ltr" />
                </div>
                <div className="space-y-2">
                  <Label className="font-tajawal flex items-center gap-2">
                    <CalendarIcon className="w-4 h-4" />
                    {text.form.travelDate}
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-full justify-start text-left font-normal font-tajawal",
                          !date && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : text.form.selectDate}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full font-tajawal bg-[#ea384c] hover:bg-[#ea384c]/90 text-white"
              >
                <Send className="w-4 h-4 mr-2" />
                {text.form.submit}
              </Button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg p-8"
          >
            <div className="text-center space-y-4">
              <h3 className="text-xl font-bold font-tajawal text-primary">
                {text.whatsapp.title}
              </h3>
              <p className="text-gray-600 font-tajawal">
                {text.whatsapp.description}
              </p>
              <Button 
                onClick={handleWhatsAppClick}
                className="bg-[#25D366] hover:bg-[#25D366]/90 text-white font-tajawal"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                {text.whatsapp.button}
              </Button>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default MaldivesOffer;
