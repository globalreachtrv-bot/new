
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

const AboutUs = () => {
  const { isEnglish } = useContext(LanguageContext);
  
  return (
    <div>
      <Navbar />
      <Container className="pt-32 pb-16">
        <h1 className="text-3xl font-bold mb-6">
          {isEnglish ? "About Us" : "عن الشركة"}
        </h1>
        <div className="prose max-w-none">
          <p className="font-tajawal">
            {isEnglish 
              ? "We are a leading travel agency specializing in custom travel packages and tours across the world."
              : "نحن وكالة سفر رائدة متخصصة في باقات السفر المخصصة والجولات في جميع أنحاء العالم."
            }
          </p>
          
          <p className="font-tajawal">
            {isEnglish
              ? "Our mission is to provide unforgettable travel experiences with personalized service and attention to detail."
              : "مهمتنا هي توفير تجارب سفر لا تنسى مع خدمة شخصية واهتمام بالتفاصيل."
            }
          </p>
          
          <h2 className="text-xl font-bold mt-8 mb-4">
            {isEnglish ? "Our Services" : "خدماتنا"}
          </h2>
          
          <ul className="space-y-2 list-disc pl-6">
            <li className="font-tajawal">{isEnglish ? "Customized travel packages" : "باقات سفر مخصصة"}</li>
            <li className="font-tajawal">{isEnglish ? "Visa assistance" : "المساعدة في التأشيرات"}</li>
            <li className="font-tajawal">{isEnglish ? "Flight bookings" : "حجوزات الطيران"}</li>
            <li className="font-tajawal">{isEnglish ? "Hotel reservations" : "حجوزات الفنادق"}</li>
            <li className="font-tajawal">{isEnglish ? "Transportation arrangements" : "ترتيبات النقل"}</li>
            <li className="font-tajawal">{isEnglish ? "Guided tours" : "جولات بمرشدين"}</li>
          </ul>
          
          <h2 className="text-xl font-bold mt-8 mb-4">
            {isEnglish ? "Contact Us" : "اتصل بنا"}
          </h2>
          
          <div className="mt-4">
            <Button className="font-tajawal">
              {isEnglish ? "Get in Touch" : "تواصل معنا"}
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default AboutUs;
