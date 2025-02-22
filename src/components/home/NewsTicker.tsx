
import { useContext, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { LanguageContext } from "../../App";
import { supabase } from "@/integrations/supabase/client";

export const NewsTicker = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [newsItems, setNewsItems] = useState<string[]>([]);

  useEffect(() => {
    fetchNews();
  }, [isEnglish]);

  const fetchNews = async () => {
    const { data, error } = await supabase
      .from('news_items')
      .select('content')
      .eq('is_english', isEnglish)
      .order('created_at', { ascending: true });
    
    if (error) {
      console.error('Error fetching news:', error);
      const defaultNews = isEnglish 
        ? ["Special Schengen visa offers", "Dubai honeymoon packages", "Maldives luxury resorts", "Book your summer vacation now"]
        : ["عروض خاصة لتأشيرات الشنغن", "باقات شهر العسل في دبي", "منتجعات المالديف الفاخرة", "احجز عطلتك الصيفية الآن"];
      setNewsItems(defaultNews);
      return;
    }

    if (data && data.length > 0) {
      setNewsItems(data.map(item => item.content));
    } else {
      const defaultNews = isEnglish 
        ? ["Special Schengen visa offers", "Dubai honeymoon packages", "Maldives luxury resorts", "Book your summer vacation now"]
        : ["عروض خاصة لتأشيرات الشنغن", "باقات شهر العسل في دبي", "منتجعات المالديف الفاخرة", "احجز عطلتك الصيفية الآن"];
      setNewsItems(defaultNews);
    }
  };

  if (newsItems.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="relative w-full max-w-5xl mx-auto bg-white/10 backdrop-blur-md rounded-xl p-4 overflow-hidden"
    >
      <div className="flex items-center gap-2 animate-[slide_60s_linear_infinite]">
        {newsItems.map((offer, index) => (
          <div 
            key={index}
            className="flex-shrink-0 whitespace-nowrap px-4"
          >
            <span className="text-[#ea384c] font-bold text-xl bg-gradient-to-r from-[#ea384c] to-[#F97316] bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(234,56,76,0.5)] animate-pulse">
              {isEnglish ? "News" : "أخبار"}
            </span>
            <span className="text-white text-lg mr-2">{offer}</span>
            {index !== newsItems.length - 1 && (
              <span className="text-accent mx-4">|</span>
            )}
          </div>
        ))}
        {newsItems.map((offer, index) => (
          <div 
            key={`duplicate-${index}`}
            className="flex-shrink-0 whitespace-nowrap px-4"
          >
            <span className="text-[#ea384c] font-bold text-xl bg-gradient-to-r from-[#ea384c] to-[#F97316] bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(234,56,76,0.5)] animate-pulse">
              {isEnglish ? "News" : "أخبار"}
            </span>
            <span className="text-white text-lg mr-2">{offer}</span>
            {index !== newsItems.length - 1 && (
              <span className="text-accent mx-4">|</span>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
};
