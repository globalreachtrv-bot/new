
import { useContext, useState } from "react";
import { LanguageContext } from "../context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Separator } from "@/components/ui/separator";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { BookingSection } from "@/components/thailand/BookingSection";
import { PageBackground } from "@/components/thailand/PageBackground";
import { Package1Section } from "@/components/thailand/Package1Section";
import { Package2Section } from "@/components/thailand/Package2Section";
import { useThailandContent } from "@/components/thailand/ThailandContent";
import { ThailandCallToAction } from "@/components/thailand/ThailandCallToAction";

const ThailandPackages = () => {
  const { isEnglish } = useContext(LanguageContext);
  const text = useThailandContent();
  const [bookings, setBookings] = useState<any[]>([]);
  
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
          
          {/* Packages container with improved spacing */}
          <div className="space-y-24 mb-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <Package1Section text={text} isEnglish={isEnglish} />
            </motion.div>
            
            <Separator className="h-px bg-gradient-to-r from-transparent via-white/30 to-transparent my-8" />
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <Package2Section text={text} isEnglish={isEnglish} />
            </motion.div>
          </div>

          {/* Call to action before booking form */}
          <ThailandCallToAction isEnglish={isEnglish} />
          
          {/* Booking section with improved animation */}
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
