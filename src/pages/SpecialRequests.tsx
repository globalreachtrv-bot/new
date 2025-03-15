
import { Navbar } from "@/components/Navbar";
import { Container } from "@/components/ui/container";
import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";
import SpecialRequestForm from "@/components/special-requests/SpecialRequestForm";

const SpecialRequests = () => {
  const { isEnglish } = useContext(LanguageContext);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Container className="pt-32 pb-16">
        <h1 className="text-3xl font-bold mb-2 font-tajawal">
          {isEnglish ? "Special Travel Requests" : "طلبات السفر الخاصة"}
        </h1>
        <p className="text-gray-600 mb-8 font-tajawal">
          {isEnglish 
            ? "Let us know your dream destination, and we'll create a custom travel package just for you."
            : "أخبرنا عن وجهة أحلامك، وسنقوم بإنشاء باقة سفر مخصصة خصيصًا لك."
          }
        </p>
        
        <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
          <SpecialRequestForm />
        </div>
      </Container>
    </div>
  );
};

export default SpecialRequests;
