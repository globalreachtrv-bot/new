
import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface DestinationsChartProps {
  title: string;
}

export const DestinationsChart = ({ title }: DestinationsChartProps) => {
  const { isEnglish } = useContext(LanguageContext);

  const destinationsData = [
    { name: isEnglish ? 'Russia' : 'روسيا', percentage: 15 },
    { name: isEnglish ? 'Turkey' : 'تركيا', percentage: 10 },
    { name: isEnglish ? 'Thailand' : 'تايلند', percentage: 12 },
    { name: isEnglish ? 'Poland' : 'بولندا', percentage: 8 },
    { name: isEnglish ? 'London' : 'لندن', percentage: 20 },
    { name: isEnglish ? 'Indonesia' : 'اندونيسيا', percentage: 5 },
    { name: isEnglish ? 'Egypt' : 'مصر', percentage: 18 },
    { name: isEnglish ? 'Dubai' : 'دبي', percentage: 7 },
    { name: isEnglish ? 'Morocco' : 'المغرب', percentage: 5 }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-12 bg-white/50 backdrop-blur-sm p-4 rounded-lg shadow-lg max-w-3xl mx-auto"
    >
      <h2 className="text-xl font-tajawal font-bold text-primary mb-4 text-center">
        {title}
      </h2>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={destinationsData} margin={{ top: 5, right: 20, bottom: 60, left: 20 }}>
            <XAxis 
              dataKey="name" 
              angle={-45}
              textAnchor="end"
              height={80}
              interval={0}
              stroke="#666"
              fontSize={14}
              tickMargin={25}
              fontFamily="Tajawal"
            />
            <YAxis
              tickFormatter={(value) => `${value}%`}
              stroke="#666"
              fontSize={12}
            />
            <Tooltip formatter={(value) => `${value}%`} />
            <Bar 
              dataKey="percentage" 
              fill="#F97316"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};
