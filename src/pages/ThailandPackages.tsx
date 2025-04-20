
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Separator } from "@/components/ui/separator";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { BookingSection } from "@/components/thailand/BookingSection";
import { PageBackground } from "@/components/thailand/PageBackground";
import { PackageCard } from "@/components/packages2/PackageCard"; 
import { useThailandContent } from "@/components/thailand/ThailandContent";
import { ThailandCallToAction } from "@/components/thailand/ThailandCallToAction";

const ThailandPackages = () => {
  const { isEnglish } = useContext(LanguageContext);
  const text = useThailandContent();
  const [bookings, setBookings] = useState<any[]>([]);
  const [selectedPackage, setSelectedPackage] = useState<number | null>(null);
  
  const formLabels = {
    name: isEnglish ? "Full Name" : "الاسم الكامل",
    people: isEnglish ? "Number of Guests" : "عدد الضيوف",
    date: isEnglish ? "Travel Date" : "تاريخ السفر",
    mobile: isEnglish ? "Phone Number" : "رقم الهاتف",
    email: isEnglish ? "Email Address" : "البريد الإلكتروني",
    submit: isEnglish ? "Book Now" : "احجز الآن"
  };
  
  const handleSubmit = (formData: any) => {
    setBookings([...bookings, formData]);
  };

  const packages = [
    {
      id: 1,
      title: text.subtitle,
      duration: "10 " + (isEnglish ? "Days" : "أيام"),
      destinations: ["Bangkok", "Phuket"],
      description: text.features,
      image: "/lovable-uploads/e2019119-7b45-4c69-9243-c436f13e1acf.png",
      highlights: text.additionalFeatures,
      price: isEnglish ? "9,500 SAR" : "9,500 ريال"
    },
    {
      id: 2,
      title: text.subtitle2,
      duration: "10 " + (isEnglish ? "Days" : "أيام"),
      destinations: ["Phuket", "Krabi", "Bangkok"],
      description: text.features,
      image: "/lovable-uploads/e2019119-7b45-4c69-9243-c436f13e1acf.png",
      highlights: text.additionalFeatures,
      price: isEnglish ? "10,500 SAR" : "10,500 ريال"
    },
    {
      id: 3,
      title: isEnglish ? "Azerbaijan Package" : "باكج اذربيجان",
      duration: "8 " + (isEnglish ? "Days" : "أيام"),
      destinations: ["Baku", "Gabala"],
      description: [
        "شامل استقبال وتوديع",
        "فندق بوليفارد ماريوت باكو",
        "فندق قافغاز ريفرسايد جابالا",
        "وجبة فطور يومية",
        "جولات سياحية",
        "مرشد سياحي",
        "شامل الضريبة"
      ],
      image: "/lovable-uploads/7ce72950-3fbe-41de-bbb1-b8921e779a7e.png",
      highlights: [
        "مدينة باكو القديمة",
        "أبراج اللهب",
        "مركز حيدر علييف",
        "جابالا"
      ],
      price: isEnglish ? "3,662 SAR" : "3,662 ريال"
    },
    {
      id: 4,
      title: isEnglish ? "Azerbaijan Package" : "باكج اذربيجان",
      duration: "6 " + (isEnglish ? "Days" : "أيام"),
      destinations: ["Baku", "Gabala"],
      description: [
        "شامل استقبال وتوديع",
        "فندق بوليفارد ماريوت باكو",
        "فندق قافغاز ريفرسايد جابالا",
        "وجبة فطور يومية",
        "جولات سياحية",
        "مرشد سياحي",
        "شامل الضريبة"
      ],
      image: "/lovable-uploads/4fb63f4b-1c0f-491b-b124-c602c9d50706.png",
      highlights: [
        "مدينة باكو القديمة",
        "أبراج اللهب",
        "مركز حيدر علييف",
        "جابالا"
      ],
      price: isEnglish ? "3,287 SAR" : "3,287 ريال"
    }
  ];
  
  return (
    <PageBackground backgroundImage="/lovable-uploads/e2019119-7b45-4c69-9243-c436f13e1acf.png">
      <Navbar />
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="min-h-screen"
      >
        <div className="container mx-auto px-4 pt-24 pb-16 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <HeroSection 
              title={text.title} 
              description={text.description}
            />
          </motion.div>
          
          <motion.div
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {packages.map((pkg) => (
              <PackageCard
                key={pkg.id}
                package={pkg}
                onClick={() => setSelectedPackage(pkg.id)}
                isSelected={selectedPackage === pkg.id}
              />
            ))}
          </motion.div>

          <Separator className="h-px bg-gradient-to-r from-transparent via-white/30 to-transparent my-16" />

          <ThailandCallToAction isEnglish={isEnglish} />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16"
          >
            <BookingSection 
              isEnglish={isEnglish} 
              bookings={bookings}
              onSubmit={handleSubmit}
              formLabels={formLabels}
            />
          </motion.div>
        </div>
      </motion.div>
    </PageBackground>
  );
};

export default ThailandPackages;
