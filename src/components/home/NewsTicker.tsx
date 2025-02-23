
import { useContext, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { LanguageContext } from "@/App";
import { supabase } from "@/integrations/supabase/client";

export const NewsTicker = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [newsItems, setNewsItems] = useState<string[]>([]);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const { data, error } = await supabase
          .from('news_items')
          .select('content')
          .eq('is_english', isEnglish)
          .order('created_at', { ascending: true });
        
        if (error) {
          console.error('Error fetching news:', error);
          return;
        }

        if (data) {
          // تحديث حالة الأخبار فقط إذا كان هناك بيانات جديدة
          const newContent = data.map(item => item.content);
          if (JSON.stringify(newContent) !== JSON.stringify(newsItems)) {
            setNewsItems(newContent);
            console.log('News items updated:', newContent); // للتأكد من تحديث البيانات
          }
        }
      } catch (err) {
        console.error('Unexpected error fetching news:', err);
      }
    };

    fetchNews(); // جلب البيانات عند التحميل الأولي

    // إعداد الاستماع للتحديثات المباشرة
    const channel = supabase
      .channel('news-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'news_items',
          filter: `is_english=eq.${isEnglish}`
        },
        () => {
          console.log('News update detected, fetching new data...');
          fetchNews();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [isEnglish]);

  if (!newsItems || newsItems.length === 0) {
    return null;
  }

  // تكرار الأخبار لضمان التمرير المستمر
  const repeatedNews = [...newsItems, ...newsItems, ...newsItems];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="relative w-full max-w-5xl mx-auto bg-white/10 backdrop-blur-md rounded-xl p-4 overflow-hidden"
    >
      <div 
        className="flex items-center gap-2"
        style={{
          animation: `scroll ${newsItems.length * 10}s linear infinite`,
          width: 'fit-content'
        }}
      >
        {repeatedNews.map((news, index) => (
          <div 
            key={`${index}-${news}`}
            className="flex-shrink-0 whitespace-nowrap px-4 flex items-center"
          >
            <span className="text-[#ea384c] font-bold text-xl bg-gradient-to-r from-[#ea384c] to-[#F97316] bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(234,56,76,0.5)] animate-pulse">
              {isEnglish ? "News" : "أخبار"}
            </span>
            <span className="text-white text-lg mx-2">{news}</span>
            <span className="text-accent mx-4">|</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
