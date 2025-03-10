
import { useState, useContext } from "react";
import { LanguageContext } from "@/App";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

export const VisitorsChart = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [period, setPeriod] = useState<'weekly' | 'monthly'>('weekly');
  
  const weeklyData = [
    { name: isEnglish ? "Sun" : "أحد", visitors: 320 },
    { name: isEnglish ? "Mon" : "اثنين", visitors: 420 },
    { name: isEnglish ? "Tue" : "ثلاثاء", visitors: 380 },
    { name: isEnglish ? "Wed" : "أربعاء", visitors: 520 },
    { name: isEnglish ? "Thu" : "خميس", visitors: 480 },
    { name: isEnglish ? "Fri" : "جمعة", visitors: 610 },
    { name: isEnglish ? "Sat" : "سبت", visitors: 570 }
  ];
  
  const monthlyData = [
    { name: isEnglish ? "Jan" : "يناير", visitors: 1200 },
    { name: isEnglish ? "Feb" : "فبراير", visitors: 1900 },
    { name: isEnglish ? "Mar" : "مارس", visitors: 2000 },
    { name: isEnglish ? "Apr" : "أبريل", visitors: 2400 },
    { name: isEnglish ? "May" : "مايو", visitors: 1800 },
    { name: isEnglish ? "Jun" : "يونيو", visitors: 3000 },
    { name: isEnglish ? "Jul" : "يوليو", visitors: 3200 },
    { name: isEnglish ? "Aug" : "أغسطس", visitors: 2800 },
    { name: isEnglish ? "Sep" : "سبتمبر", visitors: 3100 },
    { name: isEnglish ? "Oct" : "أكتوبر", visitors: 3500 },
    { name: isEnglish ? "Nov" : "نوفمبر", visitors: 3900 },
    { name: isEnglish ? "Dec" : "ديسمبر", visitors: 3700 }
  ];

  return (
    <div>
      <div className="flex justify-end mb-4">
        <div className="flex bg-gray-100 rounded-md overflow-hidden">
          <button
            className={`px-4 py-1 text-sm ${period === 'weekly' ? 'bg-accent text-white' : 'bg-transparent text-gray-700'}`}
            onClick={() => setPeriod('weekly')}
          >
            {isEnglish ? "Weekly" : "أسبوعي"}
          </button>
          <button
            className={`px-4 py-1 text-sm ${period === 'monthly' ? 'bg-accent text-white' : 'bg-transparent text-gray-700'}`}
            onClick={() => setPeriod('monthly')}
          >
            {isEnglish ? "Monthly" : "شهري"}
          </button>
        </div>
      </div>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={period === 'weekly' ? weeklyData : monthlyData}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} />
            <Tooltip 
              formatter={(value) => [`${value} ${isEnglish ? "visitors" : "زائر"}`, isEnglish ? "Visitors" : "الزوار"]}
              labelStyle={{ fontFamily: 'Tajawal' }}
              contentStyle={{ fontFamily: 'Tajawal' }}
            />
            <Bar dataKey="visitors" fill="#3498DB" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
