
import { useContext } from "react";
import { useParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { LanguageContext } from "../context/LanguageContext";
import { VisaPageHeader } from "@/components/visa/VisaPageHeader";
import { VisaFormContent } from "@/components/visa/VisaFormContent";

const VisaApplication = () => {
  const { visaType } = useParams();
  const { isEnglish } = useContext(LanguageContext);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <VisaPageHeader visaType={visaType} isEnglish={isEnglish} />
        <VisaFormContent visaType={visaType} isEnglish={isEnglish} />
      </main>
    </div>
  );
};

export default VisaApplication;
