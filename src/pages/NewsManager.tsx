
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { NewsTicker } from "@/components/home/NewsTicker";

const NewsManager = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [newOffer, setNewOffer] = useState("");

  // Define default offers
  const offersEn = [
    "Special offer: 5-day trip to Cairo starting from 1500 SAR",
    "Paris romance package: 7 days starting from 2800 SAR",
    "Moscow tour package: 10 days starting from 1800 SAR",
    "London adventure: 7 days starting from 3560 SAR"
  ];

  const offers = [
    "عرض خاص: رحلة 5 أيام إلى القاهرة تبدأ من 1500 ريال",
    "باقة رومانسية باريس: 7 أيام تبدأ من 2800 ريال",
    "باقة جولة موسكو: 10 أيام تبدأ من 1800 ريال",
    "مغامرة لندن: 7 أيام تبدأ من 3560 ريال"
  ];

  const handleAddOffer = () => {
    if (newOffer.trim()) {
      // In a real application, this would connect to a backend
      // For now, we'll just show a success message
      toast.success(
        isEnglish 
          ? "Offer added to news ticker!" 
          : "تمت إضافة العرض إلى شريط الأخبار!"
      );
      setNewOffer("");
    } else {
      toast.error(
        isEnglish 
          ? "Please enter an offer" 
          : "الرجاء إدخال عرض"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-3xl font-tajawal font-bold text-primary mb-8 text-center">
            {isEnglish ? "News Ticker Manager" : "إدارة شريط الأخبار"}
          </h1>

          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <div className="flex gap-4 mb-6">
              <Input
                value={newOffer}
                onChange={(e) => setNewOffer(e.target.value)}
                placeholder={isEnglish ? "Enter new offer..." : "أدخل العرض الجديد..."}
                className="font-tajawal"
              />
              <Button 
                onClick={handleAddOffer}
                className="font-tajawal"
              >
                {isEnglish ? "Add Offer" : "إضافة عرض"}
              </Button>
            </div>

            <div className="mb-4">
              <h2 className="text-xl font-tajawal font-bold text-gray-700 mb-4">
                {isEnglish ? "Preview" : "معاينة"}
              </h2>
              <NewsTicker />
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-yellow-700 font-tajawal">
                {isEnglish 
                  ? "Note: In this demo version, offers are not permanently stored. In a production environment, these would be saved to a database."
                  : "ملاحظة: في هذه النسخة التجريبية، لا يتم تخزين العروض بشكل دائم. في بيئة الإنتاج، سيتم حفظها في قاعدة البيانات."}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-tajawal font-bold text-gray-700 mb-4">
              {isEnglish ? "Current Offers" : "العروض الحالية"}
            </h2>
            <div className="space-y-2">
              {(isEnglish ? offersEn : offers).map((offer, index) => (
                <div 
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <span className="font-tajawal text-gray-700">{offer}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default NewsManager;
