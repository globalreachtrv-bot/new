
import { Navbar } from "@/components/Navbar";
import { SpecialRequestsGrid } from "@/components/special-requests/SpecialRequestsGrid";
import { SpecialRequestsForm } from "@/components/special-requests/SpecialRequestsForm";
import { useContext } from "react";
import { LanguageContext } from "../App";

const SpecialRequests = () => {
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      title: "Special Accommodation Requests",
      subtitle: "Discover our exclusive selection of luxury accommodations",
    },
    ar: {
      title: "طلبات الإقامة الخاصة",
      subtitle: "اكتشف مجموعتنا الحصرية من أماكن الإقامة الفاخرة",
    }
  };

  const text = isEnglish ? content.en : content.ar;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-20 pb-10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold font-tajawal text-gray-900 mb-4">
              {text.title}
            </h1>
            <p className="text-xl text-gray-600 font-tajawal">
              {text.subtitle}
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <SpecialRequestsGrid />
            </div>
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <SpecialRequestsForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecialRequests;
