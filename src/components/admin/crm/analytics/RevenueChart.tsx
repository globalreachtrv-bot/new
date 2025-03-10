
import { useState, useContext } from "react";
import { LanguageContext } from "@/App";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

export const RevenueChart = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [period, setPeriod] = useState<'weekly' | 'monthly'>('weekly');
  
  const weeklyData = [
    { name: isEnglish ? "Sun" : "أحد", revenue: 3200 },
    { name: isEnglish ? "Mon" : "اثنين", revenue: 4500 },
    { name: isEnglish ? "Tue" : "ثلاثاء", revenue: 3800 },
    { name: isEnglish ? "Wed" : "أربعاء", revenue: 5200 },
    { name: isEnglish ? "Thu" : "خميس", revenue: 4800 },
    { name: isEnglish ? "Fri" : "جمعة", revenue: 6100 },
    { name: isEnglish ? "Sat" : "سبت", revenue: 5700 }
  ];
  
  const monthlyData = [
    { name: isEnglish ? "Jan" : "يناير", revenue: 12000 },
    { name: isEnglish ? "Feb" : "فبراير", revenue: 19000 },
    { name: isEnglish ? "Mar" : "مارس", revenue: 20000 },
    { name: isEnglish ? "Apr" : "أبريل", revenue: 24000 },
    { name: isEnglish ? "May" : "مايو", revenue: 18000 },
    { name: isEnglish ? "Jun" : "يونيو", revenue: 30000 },
    { name: isEnglish ? "Jul" : "يوليو", revenue: 32000 },
    { name: isEnglish ? "Aug" : "أغسطس", revenue: 28000 },
    { name: isEnglish ? "Sep" : "سبتمبر", revenue: 31000 },
    { name: isEnglish ? "Oct" : "أكتوبر", revenue: 35000 },
    { name: isEnglish ? "Nov" : "نوفمبر", revenue: 39000 },
    { name: isEnglish ? "Dec" : "ديسمبر", revenue: 37000 }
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
          <LineChart
            data={period === 'weekly' ? weeklyData : monthlyData}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} />
            <Tooltip 
              formatter={(value) => [`$${value}`, isEnglish ? "Revenue" : "الإيرادات"]}
              labelStyle={{ fontFamily: 'Tajawal' }}
              contentStyle={{ fontFamily: 'Tajawal' }}
            />
            <Line 
              type="monotone" 
              dataKey="revenue" 
              stroke="#34495E" 
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
