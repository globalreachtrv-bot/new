
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { format, subDays, startOfDay, endOfDay } from "date-fns";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import { useContext } from "react";
import { LanguageContext } from "@/App";

export const VisitorAnalytics = () => {
  const { isEnglish } = useContext(LanguageContext);
  
  // Fetch daily visitors for the last 7 days
  const { data: dailyVisitors } = useQuery({
    queryKey: ['dailyVisitors'],
    queryFn: async () => {
      const sevenDaysAgo = subDays(new Date(), 7);
      
      const { data, error } = await supabase
        .from('visitors')
        .select('visit_date')
        .gte('visit_date', sevenDaysAgo.toISOString())
        .order('visit_date', { ascending: true });
        
      if (error) throw error;

      // Group by day
      const dailyCounts = data.reduce((acc: any, visit) => {
        const day = format(new Date(visit.visit_date), 'MM-dd');
        acc[day] = (acc[day] || 0) + 1;
        return acc;
      }, {});

      // Convert to array format for chart
      return Object.entries(dailyCounts).map(([date, count]) => ({
        date,
        visitors: count
      }));
    }
  });

  // Fetch total visitor count
  const { data: totalVisitors } = useQuery({
    queryKey: ['totalVisitors'],
    queryFn: async () => {
      const { count, error } = await supabase
        .from('visitors')
        .select('*', { count: 'exact' });
        
      if (error) throw error;
      return count;
    }
  });

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h2 className="text-2xl font-bold mb-4 font-tajawal">
          {isEnglish ? "Total Visitors" : "إجمالي الزوار"}
        </h2>
        <p className="text-4xl font-bold text-primary">
          {totalVisitors?.toLocaleString() || '0'}
        </p>
      </Card>

      <Card className="p-6">
        <h2 className="text-2xl font-bold mb-4 font-tajawal">
          {isEnglish ? "Daily Visitors (Last 7 Days)" : "الزوار اليوميين (آخر 7 أيام)"}
        </h2>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={dailyVisitors || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="date" 
                label={{ 
                  value: isEnglish ? "Date" : "التاريخ",
                  position: "bottom" 
                }} 
              />
              <YAxis 
                label={{ 
                  value: isEnglish ? "Visitors" : "الزوار",
                  angle: -90, 
                  position: "insideLeft" 
                }} 
              />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="visitors" 
                stroke="#33C3F0" 
                strokeWidth={2} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
};
